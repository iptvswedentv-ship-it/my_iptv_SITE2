import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BesterIPTV Shop - Premium Streaming Service",
  description: "Erleben Sie 80.000+ Sender & VODs in 4K/UHD mit Anti-Freeze Technologie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
