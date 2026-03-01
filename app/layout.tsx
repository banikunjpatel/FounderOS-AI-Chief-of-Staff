import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FounderOS — Clarity. Capital. Execution.",
  description: "AI-powered founder operating system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="font-sans h-full bg-gray-50">{children}</body>
    </html>
  );
}
