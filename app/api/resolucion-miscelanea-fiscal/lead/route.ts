import { randomUUID } from "node:crypto";
import { getRedis } from "@/lib/campaign-redis";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const allowedOrigins = [new URL(request.url).origin, "https://cefin.mx", "https://www.cefin.mx"];
  if (!origin || !allowedOrigins.includes(origin)) return new Response(null, { status: 403 });
  const body = await request.json().catch(() => null);
  const hash = body?.emailHash;
  if (typeof hash !== "string" || !/^[a-f0-9]{64}$/.test(hash)) {
    return new Response(null, { status: 400 });
  }

  const key = `rmf-2027:lead:${process.env.VERCEL_ENV ?? "local"}:${hash}`;
  const eventId = randomUUID();
  try {
    const first = await getRedis().set(key, eventId, { nx: true });
    return Response.json({ eventId: first ? eventId : null });
  } catch {
    console.error("RMF lead deduplication unavailable");
    return new Response(null, { status: 503 });
  }
}
