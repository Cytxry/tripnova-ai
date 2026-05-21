import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TripNova | AI Travel & Budget Ecosystem",
  description: "AI-powered travel planning, restaurant intelligence, and group wallet."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
