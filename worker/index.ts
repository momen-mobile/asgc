/**
 * The site is a static export served by this Worker's assets binding. The only
 * server-side job is the contact form: POST /api/contact sends the enquiry to
 * the client's own inbox from our own domain, so a visitor on a phone with no
 * mail app still reaches ASGC and still sees a confirmation.
 *
 * Deliberate limits, because a public send endpoint gets found:
 *  - the recipient is a constant in this file, never read from the request
 *  - the sender is a constant on our domain, so the binding's allow-list holds
 *  - the origin must be our own site, so another page cannot post here
 *  - a honeypot field the form fills invisibly and a human never sees
 *  - a per-address sliding window, plus a body size cap
 *  - validation happens here as well as in the browser
 *  - failures return a plain message, never the provider's error text
 */

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  EMAIL: {
    send(message: Record<string, unknown>): Promise<{ messageId: string }>;
  };
}

const TO = "info@asgc-construction.com";
const FROM = { email: "website@asgc-construction.com", name: "ASGC website" };
const ALLOWED_HOSTS = ["asgc-construction.com", "www.asgc-construction.com"];
const MAX_BODY = 8 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

// Per-isolate, so it resets when the isolate recycles and is not shared across
// colos. It stops a script hammering one endpoint, not a distributed flood;
// Cloudflare's own bot protection sits in front of it.
const hits = new Map<string, number[]>();

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });

const clean = (value: unknown, max: number) =>
  typeof value === "string"
    ? value.replace(/\s+/g, " ").trim().slice(0, max)
    : "";

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname !== "/api/contact") return env.ASSETS.fetch(request);

    if (request.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405,
        headers: { allow: "POST" },
      });
    }

    // Fail closed. A form that says "sent" when nothing was sent is worse than
    // the mail app it replaced, so a missing binding is a visible failure.
    if (!env.EMAIL || typeof env.EMAIL.send !== "function") {
      console.error("contact: EMAIL binding is not configured");
      return json({ ok: false, error: "not_configured" }, 503);
    }

    const origin = request.headers.get("origin") || "";
    const host = request.headers.get("host") || "";
    const originHost = origin ? new URL(origin).host : "";
    if (
      (originHost && !ALLOWED_HOSTS.includes(originHost)) ||
      !ALLOWED_HOSTS.includes(host)
    ) {
      return json({ ok: false, error: "bad_origin" }, 403);
    }

    const declared = Number(request.headers.get("content-length") || "0");
    if (declared > MAX_BODY)
      return json({ ok: false, error: "too_large" }, 413);

    const raw = await request.text();
    if (raw.length > MAX_BODY)
      return json({ ok: false, error: "too_large" }, 413);

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return json({ ok: false, error: "bad_request" }, 400);
    }

    // Honeypot: a real visitor never fills this, a form-filling bot does.
    if (clean(body.company, 40) !== "")
      return json({ ok: true, id: "accepted" });

    const name = clean(body.name, 80);
    const email = clean(body.email, 120);
    const phone = clean(body.phone, 30);
    const message = clean(body.message, 4000);
    const digits = phone.replace(/\D/g, "");
    const locale = body.locale === "en" ? "en" : "ar";

    if (name.length < 2) return json({ ok: false, error: "name" }, 422);
    if (digits.length < 7 || digits.length > 15)
      return json({ ok: false, error: "phone" }, 422);
    if (message.length < 10) return json({ ok: false, error: "message" }, 422);

    const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? email
      : undefined;

    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    if (rateLimited(ip)) return json({ ok: false, error: "rate_limited" }, 429);

    const safe = (s: string) =>
      s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const subject = `ASGC website: ${name}`;
    const text = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      ...(replyTo ? [`Email: ${replyTo}`] : []),
      `Language: ${locale}`,
      "",
      message,
    ].join("\n");
    const html = `<h2 style="font:600 16px system-ui">New enquiry from the website</h2>
<table style="font:14px system-ui;border-collapse:collapse">
<tr><td style="padding:4px 12px 4px 0;color:#666">Name</td><td>${safe(name)}</td></tr>
<tr><td style="padding:4px 12px 4px 0;color:#666">Phone</td><td dir="ltr">${safe(phone)}</td></tr>
<tr><td style="padding:4px 12px 4px 0;color:#666">Page language</td><td>${locale}</td></tr>
${replyTo ? `<tr><td style="padding:4px 12px 4px 0;color:#666">Email</td><td dir="ltr">${safe(replyTo)}</td></tr>` : ""}
</table>
<p style="font:14px/1.6 system-ui;white-space:pre-wrap">${safe(message)}</p>`;

    try {
      await env.EMAIL.send({
        to: TO,
        from: FROM,
        subject,
        text,
        html,
        ...(replyTo ? { replyTo } : {}),
      });
    } catch (error) {
      const code =
        error instanceof Error && "code" in error
          ? (error as { code?: string }).code
          : "";
      console.error("contact send failed", code);
      // The code is a Cloudflare provisioning state, not a secret, and it is the
      // one thing support needs to say what is missing. The visitor's page still
      // shows its own plain message.
      return json({ ok: false, error: "send_failed", code: code || "unknown" }, 502);
    }

    return json({ ok: true });
  },
};
