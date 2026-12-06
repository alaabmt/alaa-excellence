import { createHandler } from "./handler.ts";

Deno.serve(createHandler({
  url: Deno.env.get("SUPABASE_URL") || "",
  anonKey: Deno.env.get("SUPABASE_ANON_KEY") || "",
  serviceKey: Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "",
  ownerId: Deno.env.get("CPHQ_ADMIN_USER_ID") || "",
  registerUrl: Deno.env.get("CPHQ_REGISTER_URL"),
}));
