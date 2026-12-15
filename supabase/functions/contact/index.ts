import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://okm06.github.io", "http://127.0.0.1:5173", "http://localhost:5173",
  "http://127.0.0.1:4173", "http://localhost:4173",
]);
const hash = async (value: string) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)))).map(n => n.toString(16).padStart(2, "0")).join("");

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") || "";
  const headers = {
    "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Vary": "Origin",
    ...(allowedOrigins.has(origin) ? { "Access-Control-Allow-Origin": origin } : {}),
    "Access-Control-Allow-Headers": "apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
  const reply = (status: number, body: object) => new Response(JSON.stringify(body), { status, headers });
  if (!allowedOrigins.has(origin)) return reply(403, { error: "허용되지 않은 요청입니다." });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return reply(405, { error: "POST 요청만 가능합니다." });
  try {
    const keys = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}");
    const publicKey = req.headers.get("apikey");
    if (!publicKey || ![...Object.values(keys), Deno.env.get("SUPABASE_ANON_KEY")].includes(publicKey)) {
      return reply(401, { error: "연결 설정을 확인해 주세요." });
    }
    if (!req.headers.get("content-type")?.includes("application/json")) return reply(415, { error: "JSON 형식으로 보내주세요." });
    const raw = await req.text();
    if (raw.length > 12000) return reply(413, { error: "입력 내용이 너무 깁니다." });
    let body;
    try { body = JSON.parse(raw); } catch { return reply(400, { error: "입력 내용을 확인해 주세요." }); }
    if (!body || typeof body !== "object" || Array.isArray(body)) return reply(400, { error: "입력 내용을 확인해 주세요." });
    const { requestId, website = "" } = body;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const replyTo = typeof body.replyTo === "string" ? body.replyTo.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo);
    const digits = replyTo.replace(/\D/g, "");
    const isPhone = /^\+?[\d().\s-]+$/.test(replyTo) && digits.length >= 7 && digits.length <= 15;
    if (website || typeof requestId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId)
      || !name || name.length > 60 || /[\r\n]/.test(name) || !message || message.length > 2000 || replyTo.length > 254 || (!isEmail && !isPhone)) {
      return reply(400, { error: "이름, 연락처, 메시지를 확인해 주세요." });
    }
    const resendKey = Deno.env.get("RESEND_API_KEY");
    const secret = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}").default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!secret || !resendKey) return reply(503, { error: "문의 연결을 준비 중입니다. 이메일로 연락해 주세요." });
    const db = createClient(Deno.env.get("SUPABASE_URL")!, secret, { auth: { persistSession: false, autoRefreshToken: false } });
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const clientHash = await hash(ip + resendKey);
    const payloadHash = await hash(JSON.stringify([name, replyTo, message]));
    const { data: reservation, error } = await db.rpc("reserve_portfolio_contact", {
      p_id: requestId, p_name: name, p_reply_to: replyTo, p_message: message,
      p_client_hash: clientHash, p_payload_hash: payloadHash,
    });
    if (error || !reservation) return reply(503, { error: "접수하지 못했어요. 잠시 후 다시 시도해 주세요." });
    if (reservation.status === "limited") return reply(429, { error: "접수가 잠시 제한됐어요. 잠시 후 다시 시도하거나 이메일로 연락해 주세요." });
    if (reservation.status === "conflict") return reply(409, { error: "입력 내용을 다시 확인해 주세요." });
    if (reservation.notification === "sent") return reply(200, { ok: true });
    // The recipient is fixed on the server; visitors cannot send mail to arbitrary people.
    let notified = false;
    try {
      const sent = await fetch("https://api.resend.com/emails", {
        method: "POST", signal: AbortSignal.timeout(10000),
        headers: { "Authorization": `Bearer ${resendKey}`, "Content-Type": "application/json", "Idempotency-Key": `portfolio-contact/${requestId}` },
        body: JSON.stringify({
          from: "OKM Portfolio <onboarding@resend.dev>", to: ["a24887314@gmail.com"],
          subject: `[포트폴리오 문의] ${name}`,
          text: `이름: ${name}\n답장 연락처: ${replyTo}\n\n${message}\n\n접수번호: ${requestId}`,
          ...(isEmail ? { reply_to: replyTo } : {}),
        }),
      });
      notified = sent.ok;
    } catch { /* The stored inquiry remains available in the dashboard. */ }
    await db.from("portfolio_contacts").update({ notification_status: notified ? "sent" : "failed" }).eq("id", requestId);
    return reply(200, { ok: true });
  } catch {
    return reply(503, { error: "접수 결과를 확인하지 못했어요. 다시 시도하거나 이메일로 연락해 주세요." });
  }
});
