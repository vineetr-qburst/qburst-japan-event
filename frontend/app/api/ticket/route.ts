import { NextRequest, NextResponse } from "next/server";
import { getBookingByUserId } from "@/lib/mock-db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const userId = req.nextUrl.searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  const booking = getBookingByUserId(userId);

  if (!booking) {
    return NextResponse.json({ error: "No booking found" }, { status: 404 });
  }

  // The QR payload should be something your check-in scanner can verify —
  // e.g. a signed token, not raw user data. This is a simple placeholder.
  const qrValue = JSON.stringify({
    eventId: booking.eventId,
    userId: booking.lineUserId,
    seat: booking.seat,
  });

  return NextResponse.json({
    qrValue,
    seat: booking.seat,
    name: booking.name,
    eventId: booking.eventId,
  });
}
