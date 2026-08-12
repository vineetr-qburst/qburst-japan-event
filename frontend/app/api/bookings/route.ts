import { NextRequest, NextResponse } from "next/server";
import { createBooking, getBookingByUserId, nextSeatNumber } from "@/lib/mock-db";
import { DEFAULT_EVENT_ID } from "@/lib/event-data";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { lineUserId, name, email, phone } = body ?? {};

  if (!lineUserId || !name || !email || !phone) {
    return NextResponse.json(
      { error: "lineUserId, name, email and phone are required" },
      { status: 400 }
    );
  }

  const existing = getBookingByUserId(lineUserId);
  if (existing) {
    return NextResponse.json({ success: true, booking: existing });
  }

  // TODO: verify the request is actually from this LINE user by validating
  // the ID token (see /api/auth/verify) before trusting lineUserId from the body.

  const booking = createBooking({
    lineUserId,
    eventId: DEFAULT_EVENT_ID,
    name,
    email,
    phone,
    seat: nextSeatNumber(),
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ success: true, booking });
}
