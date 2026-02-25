import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brooke Nava Design",
  description: "UX designer creating experiences that feel effortless",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
