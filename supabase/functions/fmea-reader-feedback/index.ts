const ALLOWED = new Set(["https://tamayuz10x.com","https://www.tamayuz10x.com"]);
const ARTICLES = new Set(["article-preventive-engineering-fmea-afmea-fta","article-preventive-engineering-ai-human-hybrid-fmea","article-preventive-engineering-mcdm-fmea-risk-prioritization"]);
const encoder = new TextEncoder();
Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") || "";
  const cors = {"Access-Control-Allow-Origin": ALLOWED.has(origin) ? origin : "https://tamayuz10x.com","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"authorization, apikey, content-type","Vary":"Origin","Cache-Control":"no-store"};
  const response = (status: number, payload: object) => new Response(JSON.stringify(payload),{status,headers:{...cors,"Content-Type":"application/json; charset=utf-8"}});
  if (!ALLOWED.has(origin)) return response(403,{ok:false,code:"origin_not_allowed"});
  if (req.method === "OPTIONS") return new Response(null,{status:204,headers:cors});
  if (req.method !== "POST") return response(405,{ok:false,code:"method_not_allowed"});
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return response(415,{ok:false,code:"json_required"});
  if (Number(req.headers.get("content-length") || 0) > 8192) return response(413,{ok:false,code:"too_large"});
  let body: Record<string, unknown>;
  try {const bytes=await req.arrayBuffer();if(bytes.byteLength>8192)return response(413,{ok:false,code:"too_large"});body=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));if(!body||typeof body!=="object"||Array.isArray(body))return response(400,{ok:false,code:"invalid_payload"});}
  catch{return response(400,{ok:false,code:"invalid_json"});}
  const a=typeof body.article_id==="string"?body.article_id:"";
  const locale=typeof body.language==="string"?body.language:"";
  const message=typeof body.message==="string"?body.message.trim():"";
  const email=typeof body.email==="string"?body.email.trim():"";
  if(body.honeypot) return response(400,{ok:false,code:"invalid_payload"});
  if(!ARTICLES.has(a)||!["ar","en"].includes(locale)||[...message].length<3||[...message].length>2000||email.length>254||(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message))return response(400,{ok:false,code:"invalid_payload"});
  const project=Deno.env.get("SUPABASE_URL");const secret=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if(!project||!secret)return response(503,{ok:false,code:"unavailable"});
  try {
    const ip=(req.headers.get("cf-connecting-ip")||req.headers.get("x-real-ip")||req.headers.get("x-forwarded-for")||"unknown").split(",")[0].trim().slice(0,128);
    const key=await crypto.subtle.importKey("raw",encoder.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
    const sig=await crypto.subtle.sign("HMAC",key,encoder.encode("fmea-feedback:"+new Date().toISOString().slice(0,10)+":"+ip));
    const bucket=Array.from(new Uint8Array(sig)).map(b=>b.toString(16).padStart(2,"0")).join("");
    const result=await fetch(project+"/rest/v1/rpc/fmea_submit_reader_feedback",{method:"POST",headers:{"apikey":secret,"Authorization":"Bearer "+secret,"Content-Type":"application/json"},body:JSON.stringify({p_article_id:a,p_locale:locale,p_message:message,p_reply_email:email||null,p_bucket:bucket})});
    if(!result.ok){let code="";try{code=String((await result.json()).message||"");}catch{};if(code==="FMEA_RATE_LIMIT")return response(429,{ok:false,code:"rate_limited"});return response(503,{ok:false,code:"save_failed"});}
    const id=await result.json();
    if(typeof id!=="string"||!/^[0-9a-f-]{36}$/i.test(id))return response(503,{ok:false,code:"save_failed"});
    return response(201,{ok:true,id,status:"pending"});
  }catch{return response(503,{ok:false,code:"save_failed"});}
});