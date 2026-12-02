const TOPICS = new Set(["funding", "platform", "studio", "partner", "city-maturity", "studio-feedback"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Invalid JSON" }, { status: 400 });

  const entry: Record<string, string> = Object.fromEntries(
    Object.entries(body)
      .filter(([, v]) => typeof v === "string")
      .map(([k, v]) => [k, (v as string).trim().slice(0, 5000)]),
  );

  if (
    !TOPICS.has(entry.topic) ||
    !entry.company ||
    !entry.name ||
    !EMAIL.test(entry.email ?? "") ||
    entry.consent !== "on"
  )
    return Response.json({ error: "Missing or invalid fields" }, { status: 422 });

  const payload = { ...entry, receivedAt: new Date().toISOString() };
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => null);
    if (!res?.ok) return Response.json({ error: "Delivery failed" }, { status: 502 });
  } else {
    console.info("[contact]", entry.topic, entry.company, entry.email);
  }

  return Response.json({ ok: true });
}
