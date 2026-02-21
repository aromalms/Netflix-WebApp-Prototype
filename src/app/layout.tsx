/**
 * layout.tsx — Root layout for the Next.js application
 *
 * Sets up:
 * - Global CSS imports (Tailwind + custom styles)
 * - HTML metadata (title, description, favicon)
 * - Dark background body styling for the Netflix theme
 * - Inter font from Google Fonts via next/font
 */

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Netflix Web App",
  description:
    "A Netflix web app prototype with hover previews and full-screen playback. Built with Next.js, Tailwind CSS & Zustand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-950 antialiased`}>
        {children}
      </body>
    </html>
  );
}
