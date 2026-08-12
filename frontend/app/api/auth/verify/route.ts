import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Verifies a LIFF ID token against LINE's verify endpoint so you can trust
// the userId a client claims to be, instead of taking it at face value in
// /api/bookings and /api/ticket. Wire this in before going to production.
export async function POST(req: NextRequest) {
  const { idToken } = await req.json();

  if (!idToken) {
    return NextResponse.json({ error: "idToken is required" }, { status: 400 });
  }

  const clientId = process.env.LINE_LIFF_CHANNEL_ID;
  if (!clientId) {
    return NextResponse.json(
      { error: "LINE_LIFF_CHANNEL_ID is not configured on the server" },
      { status: 500 }
    );
  }

  const res = await fetch("https://api.line.me/oauth2/v2.1/verify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ id_token: idToken, client_id: clientId }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Invalid ID token" }, { status: 401 });
  }

  const payload = await res.json();
  return NextResponse.json({ verified: true, sub: payload.sub });
}
