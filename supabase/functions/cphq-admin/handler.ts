// Read-only CPHQ administration. Never use client claims for authorization.
export type Config = {
  url: string;
  anonKey: string;
  serviceKey: string;
  ownerId: string;
  registerUrl?: string;
};

const origins = new Set(["https://tamayuz10x.com", "https://www.tamayuz10x.com"]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const listFields = "id,domain_number,task_label,stem,status,created_at";
const detailFields = listFields + ",choices,correct_index,rationales,lesson";

function registerLink(value?: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.origin === "https://docs.google.com" &&
      /^\/spreadsheets\/d\/[A-Za-z0-9_-]+\/edit\/?$/.test(url.pathname)
      ? url.origin + url.pathname : null;
  } catch {
    return null;
  }
}

function validId(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

export function createHandler(config: Config, request: typeof fetch = fetch) {
  return async (req: Request): Promise<Response> => {
    const origin = req.headers.get("Origin") || "";
    const headers = new Headers({
      "Cache-Control": "private, no-store",
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Vary": "Origin",
    });
    if (origins.has(origin)) {
      headers.set("Access-Control-Allow-Origin", origin);
      headers.set("Access-Control-Allow-Headers", "authorization, apikey, content-type, x-client-info");
      headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    }
    const respond = (status: number, body: unknown) =>
      new Response(JSON.stringify(body), { status, headers });
    if (!origins.has(origin)) return respond(403, { error: "forbidden_origin" });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (req.method !== "POST") return respond(405, { error: "method_not_allowed" });
    if (!config.url || !config.anonKey || !config.serviceKey || !uuid.test(config.ownerId)) {
      return respond(503, { error: "admin_not_configured" });
    }
    const authorization = req.headers.get("Authorization") || "";
    if (!/^Bearer [^\s]+$/.test(authorization)) return respond(401, { error: "login_required" });

    try {
      // Auth server confirms the current user. Only the explicitly configured owner UUID is allowed.
      const auth = await request(config.url + "/auth/v1/user", {
        headers: { apikey: config.anonKey, Authorization: authorization },
        signal: AbortSignal.timeout(8000),
      });
      if (!auth.ok) return respond(401, { error: "invalid_session" });
      const user = await auth.json();
      if (user.id !== config.ownerId || user.is_anonymous === true || user.role !== "authenticated") {
        return respond(403, { error: "admin_only" });
      }

      const raw = await req.text();
      if (raw.length > 2048) return respond(413, { error: "request_too_large" });
      let body: Record<string, unknown>;
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
        body = parsed;
      } catch {
        return respond(400, { error: "invalid_request" });
      }

      // Credentials remain on the server. The table and selected columns are fixed.
      const read = async (params: URLSearchParams, count = false) => {
        const url = new URL("/rest/v1/cphq_questions", config.url);
        url.search = params.toString();
        const response = await request(url, {
          method: count ? "HEAD" : "GET",
          headers: {
            apikey: config.serviceKey,
            Authorization: "Bearer " + config.serviceKey,
            ...(count ? { Prefer: "count=exact", Range: "0-0" } : {}),
          },
          signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error("bank_unavailable");
        if (!count) return response.json();
        const total = response.headers.get("Content-Range")?.split("/").pop();
        if (!total || !/^\d+$/.test(total)) throw new Error("count_unavailable");
        return Number(total);
      };

      if (body.action === "summary") {
        const [total, published] = await Promise.all([
          read(new URLSearchParams({ select: "id" }), true),
          read(new URLSearchParams({ select: "id", status: "eq.published" }), true),
        ]);
        return respond(200, { total, published, register_url: registerLink(config.registerUrl), checked_at: new Date().toISOString() });
      }
      if (body.action === "detail") {
        if (!validId(body.id)) return respond(400, { error: "invalid_id" });
        const rows = await read(new URLSearchParams({
          select: detailFields, id: "eq." + body.id, limit: "1",
        }));
        if (!Array.isArray(rows) || rows.length === 0) return respond(404, { error: "not_found" });
        return respond(200, { item: rows[0], checked_at: new Date().toISOString() });
      }
      if (body.action === "list") {
        const params = new URLSearchParams({ select: listFields, order: "id.desc", limit: "100" });
        const { from, to } = body;
        if (from !== undefined || to !== undefined) {
          if (!validId(from) || !validId(to) || to < from || to - from >= 100) {
            return respond(400, { error: "invalid_range" });
          }
          params.append("id", "gte." + from);
          params.append("id", "lte." + to);
          params.set("order", "id.asc");
        }
        const rows = await read(params);
        return respond(200, { items: rows, checked_at: new Date().toISOString() });
      }
      return respond(400, { error: "invalid_action" });
    } catch {
      // Do not log tokens, credentials, user data or question content.
      return respond(503, { error: "admin_unavailable" });
    }
  };
}
