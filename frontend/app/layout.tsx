import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LiffProvider } from "@/lib/liff-provider";

export const metadata: Metadata = {
  title: "Event Booking",
  description: "LIFF event booking application",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#010101] text-white antialiased">
        <LiffProvider>
          <div className="mx-auto min-h-screen max-w-md px-0">{children}</div>
        </LiffProvider>
      </body>
    </html>
  );
}
