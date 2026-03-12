"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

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

export default function Sidebar() {
  const pathname = usePathname();
  const [pinnedItems, setPinnedItems] = useState<Set<string>>(new Set());
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  // Load pinned items from localStorage on mount
  useEffect(() => {
    setIsClient(true);
    const stored = localStorage.getItem("pinnedNavItems");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setPinnedItems(new Set(parsed));
      } catch (e) {
        console.error("Failed to parse pinned items:", e);
      }
    }
  }, []);

  // Save pinned items to localStorage whenever they change
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("pinnedNavItems", JSON.stringify([...pinnedItems]));
    }
  }, [pinnedItems, isClient]);

  const togglePin = (href: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPinnedItems((prev) => {
      const next = new Set(prev);
      if (next.has(href)) {
        next.delete(href);
      } else {
        next.add(href);
      }
      return next;
    });
  };

  const pinnedNavItems = navItems.filter((item) => pinnedItems.has(item.href));

  const renderNavItem = (item: typeof navItems[0], isPinned: boolean = false) => {
    const isActive = pathname === item.href;
    
    return (
      <div
        key={`${item.href}-${isPinned ? "pinned" : "nav"}`}
        className="relative"
        onMouseEnter={() => setHoveredItem(item.href)}
        onMouseLeave={() => setHoveredItem(null)}
      >
        <Link
          href={item.href}
          className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
            isActive
              ? "bg-orange-100 text-orange-900 font-medium"
              : "text-gray-700 hover:bg-gray-200 hover:text-gray-900"
          } ${isPinned ? "font-semibold" : ""}`}
        >
          <span>{item.icon}</span>
          {item.label}
          {isPinned && (
            <span className="ml-auto text-orange-500 text-xs">📌</span>
          )}
        </Link>
        <button
          onClick={(e) => togglePin(item.href, e)}
          className={`absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded transition-opacity ${
            hoveredItem === item.href || pinnedItems.has(item.href)
              ? "opacity-100"
              : "opacity-0"
          } ${
            pinnedItems.has(item.href)
              ? "text-orange-500 hover:text-orange-600"
              : "text-gray-400 hover:text-gray-600"
          }`}
          title={pinnedItems.has(item.href) ? "Unpin" : "Pin"}
        >
          📌
        </button>
      </div>
    );
  };

  return (
    <nav className="w-56 shrink-0 bg-gray-50 border-r border-gray-200 p-4 flex flex-col gap-1">
      <div className="mb-6 px-2">
        <h1 className="text-sm font-bold text-orange-600 tracking-wide uppercase">
          Research HQ
        </h1>
        <p className="text-xs text-gray-500 mt-1">ThickLens</p>
      </div>

      {/* My Tools Section */}
      {isClient && (
        <>
          <div className="mb-2">
            <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide px-2 mb-2">
              📌 My Tools
            </h2>
            {pinnedNavItems.length > 0 ? (
              <div className="flex flex-col gap-1">
                {pinnedNavItems.map((item) => renderNavItem(item, true))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic px-3 py-2">
                Pin your favorites here
              </p>
            )}
          </div>
          <div className="border-t border-gray-300 my-2" />
        </>
      )}

      {/* Full Navigation */}
      {navItems.map((item) => renderNavItem(item))}
    </nav>
  );
}
