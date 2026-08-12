import { Booking } from "./types";

// NOTE: This is an in-memory stand-in for a real database (Postgres, DynamoDB,
// etc). It resets whenever the server restarts and won't work across multiple
// server instances. Swap the functions below for real DB calls when you wire
// up persistence — the API route handlers that call these don't need to change.

declare global {
  // eslint-disable-next-line no-var
  var __bookings: Map<string, Booking> | undefined;
}

const bookings = global.__bookings ?? new Map<string, Booking>();
global.__bookings = bookings;

export function getBookingByUserId(lineUserId: string): Booking | undefined {
  return bookings.get(lineUserId);
}

export function createBooking(booking: Booking): Booking {
  bookings.set(booking.lineUserId, booking);
  return booking;
}

let seatCounter = 100;
export function nextSeatNumber(): string {
  seatCounter += 1;
  return `A-${seatCounter}`;
}
