import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "PaperApps Golf (Web)",
  description: "...",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased flex flex-col justify-center items-center w-screen h-screen`}
      >
        <h1 className="mb-2 text-2xl font-bold">PaperApps Golf (for the web)</h1>
        {children}
      </body>
    </html>
  );
}
