import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Todos",
  description: "A simple day-based todo list stored in your browser.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
