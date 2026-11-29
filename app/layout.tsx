import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flowtra Intelligence",
  // Default for routes without their own metadata; the home page sets one per experience.
  description:
    "Flowtra Intelligence builds Flowtra Healthcare: insurance revenue control and a hospital information system for Indian private hospitals.",
  icons: {
    icon: "/flowtra-mark-192.png",
    shortcut: "/flowtra-mark-192.png",
    apple: "/flowtra-mark-192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
