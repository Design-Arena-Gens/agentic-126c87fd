import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Motivation Agent",
  description: "Tap the agent for a burst of motivation anytime.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
