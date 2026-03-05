import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BookForge Studio",
  description: "Professional book writing, design, and illustration platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
