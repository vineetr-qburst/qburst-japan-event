import { NextRequest, NextResponse } from "next/server";
import { getBookingByUserId } from "@/lib/mock-db";

// Per-user data must never be statically cached.
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const userId = req.nextUrl.searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  const booking = getBookingByUserId(userId);

  return NextResponse.json({
    booked: Boolean(booking),
    booking: booking ?? null,
  });
}
