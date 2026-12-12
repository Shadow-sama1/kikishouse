import type { APIRoute } from "astro";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const requests = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function json(data: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  requests.forEach((entry, key) => {
    if (entry.resetAt <= now) requests.delete(key);
  });

  const entry = requests.get(ip);

  if (!entry || entry.resetAt <= now) {
    requests.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

export const POST: APIRoute = async ({ request }) => {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return json({ message: "Too many requests. Please try again shortly." }, 429);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ message: "Please send valid JSON." }, 400);
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return json({ message: "Thanks! Your message was received." });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact =
    typeof body.contact === "string" ? body.contact.trim() : "";
  const message =
    typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 80) {
    return json({ message: "Please enter a name between 2 and 80 characters." }, 400);
  }

  if (contact.length < 5 || contact.length > 120) {
    return json({ message: "Please enter a valid email or phone number." }, 400);
  }

  if (message.length < 10 || message.length > 1_000) {
    return json({ message: "Please enter a message between 10 and 1,000 characters." }, 400);
  }

  const webhookUrl = import.meta.env.FEEDBACK_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("FEEDBACK_WEBHOOK_URL is not configured.");
    return json(
      { message: "Message delivery is unavailable right now. Please use WhatsApp." },
      503,
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "KikisHouse-Site/1.0",
      },
      body: JSON.stringify({
        name,
        contact,
        message,
        source: "kikis-house-contact-form",
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      console.error(`Feedback webhook returned ${response.status}.`);
      return json(
        { message: "We couldn't send your message. Please try WhatsApp." },
        502,
      );
    }
  } catch (error) {
    console.error("Feedback webhook request failed.", error);
    return json(
      { message: "We couldn't send your message. Please try WhatsApp." },
      502,
    );
  }

  return json({ message: "Thanks! We'll be in touch soon." });
};
