import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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

const navItems = [
  { href: "/", label: "Overview", icon: "📊" },
  { href: "/interviews", label: "Interviews", icon: "📝" },
  { href: "/themes", label: "Theme Heatmap", icon: "🔥" },
  { href: "/evidence", label: "Evidence Explorer", icon: "💬" },
  { href: "/hypotheses", label: "Hypotheses", icon: "🧪" },
  { href: "/opportunities", label: "Opportunities", icon: "🎯" },
  { href: "/ux-insights", label: "UX Insights", icon: "💡" },
  { href: "/presentation-script", label: "Presentation", icon: "🎤" },
  { href: "/slide-scripts", label: "Slide Scripts", icon: "📝" },
  { href: "/design-ideas", label: "Design Ideas", icon: "🎨" },
  { href: "/guides", label: "Guides", icon: "📖" },
];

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
          <nav className="w-56 shrink-0 bg-gray-50 border-r border-gray-200 p-4 flex flex-col gap-1">
            <div className="mb-6 px-2">
              <h1 className="text-sm font-bold text-orange-600 tracking-wide uppercase">
                Research HQ
              </h1>
              <p className="text-xs text-gray-500 mt-1">ThickLens</p>
            </div>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-colors"
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <main className="flex-1 min-w-0 p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
