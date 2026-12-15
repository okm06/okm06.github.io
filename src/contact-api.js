// Browser-safe project URL and publishable key; private keys stay in Supabase Secrets.
const endpoint = "https://aetqngklohvxpkjhmnuu.supabase.co/functions/v1/contact";
const publishableKey = "sb_publishable_YZK5-pA86n7Q2LDTwOBkuw_H0ubSAmU";

export async function sendContact(payload) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: publishableKey },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.ok !== true) {
    throw new Error(data.error || "접수하지 못했어요. 잠시 후 다시 시도해 주세요.");
  }
}
