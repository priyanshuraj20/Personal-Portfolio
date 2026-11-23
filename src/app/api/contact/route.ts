import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 5;
const attempts = new Map<string, number[]>();

function jsonError(error: string, status: number) {
  return NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  let originMatches = true;
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      originMatches = originHost === host || originHost.endsWith(".vercel.app");
    } catch {
      originMatches = false;
    }
  }

  if (!originMatches) {
    return jsonError("Request origin could not be verified.", 403);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 12_000) return jsonError("Message payload is too large.", 413);

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError("Please submit a valid JSON payload.", 400);
  }

  if (!payload || typeof payload !== "object") return jsonError("Please submit a valid message.", 400);
  const body = payload as Record<string, unknown>;

  // Honeypot: quietly accept bot submissions without error or email dispatch
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 1 || name.length > 100) return jsonError("Please enter your name (up to 100 characters).", 400);
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonError("Please enter a valid email address.", 400);
  if (message.length < 10 || message.length > 5000) return jsonError("Message must be between 10 and 5,000 characters.", 400);

  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ||
    "unknown";

  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((timestamp) => now - timestamp < WINDOW_MS);
  if (recent.length >= LIMIT) return jsonError("Too many messages submitted. Please wait before sending another.", 429);
  recent.push(now);
  attempts.set(ip, recent);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    return jsonError(
      "The contact email delivery service is currently awaiting configuration (RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL). Please reach out directly to itzpriyanshudev@gmail.com in the meantime.",
      503
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio Inquiry] From ${name.replace(/[\r\n]/g, " ")}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Resend API rejected message:", response.status, detail.slice(0, 500));
      return jsonError("The email delivery service could not accept your message. Please email me directly.", 502);
    }

    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Contact email dispatch failed:", error);
    return jsonError("The email service is temporarily unreachable. Please email me directly at itzpriyanshudev@gmail.com.", 502);
  }
}
