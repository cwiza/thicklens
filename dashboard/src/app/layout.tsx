import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SidebarFoundry from "@/components/SidebarFoundry";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UX Research Command Center",
  description: "Customer research insights dashboard for ThickLens",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}
      >
        <div className="flex min-h-screen">
          <SidebarFoundry />
          <main className="flex-1 min-w-0 p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
