import { NextResponse } from "next/server";

type Registration = { name?: unknown; email?: unknown; phone?: unknown };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as Registration | null;
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !/^[0-9+ ()-]{8,}$/.test(phone)) return NextResponse.json({ message: "Revisa los datos proporcionados e inténtalo de nuevo." }, { status: 400 });

  const endpoint = process.env.RMF_2027_REGISTRATION_ENDPOINT;
  if (!endpoint) return NextResponse.json({ message: "El registro aún no está configurado. Inténtalo más tarde." }, { status: 503 });
  try {
    const response = await fetch(endpoint, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name, email, phone, campaign: "resolucion-miscelanea-fiscal-2027" }) });
    if (!response.ok) throw new Error("upstream failed");
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ message: "No pudimos enviar tu registro. Inténtalo nuevamente." }, { status: 502 }); }
}
