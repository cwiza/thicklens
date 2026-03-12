"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navItems = [
  { href: "/", label: "Overview", icon: "📊", section: "research", subtitle: "Research summary dashboard" },
  { href: "/interviews", label: "Interviews", icon: "📝", section: "research", subtitle: "Interview summaries & data" },
  { href: "/themes", label: "Theme Heatmap", icon: "🔥", section: "research", subtitle: "Theme frequency analysis" },
  { href: "/evidence", label: "Evidence Explorer", icon: "💬", section: "research", subtitle: "Customer quote search" },
  { href: "/hypotheses", label: "Hypotheses", icon: "🧪", section: "analysis", subtitle: "Research hypotheses tracker" },
  { href: "/opportunities", label: "Opportunities", icon: "🎯", section: "analysis", subtitle: "Product opportunities" },
  { href: "/ux-insights", label: "UX Insights", icon: "💡", section: "analysis", subtitle: "User experience findings" },
  { href: "/presentation-script", label: "Presentation", icon: "🎤", section: "presentation", subtitle: "Executive presentation" },
  { href: "/slide-scripts", label: "Slide Scripts", icon: "📝", section: "presentation", subtitle: "Slide-by-slide scripts" },
  { href: "/design-ideas", label: "Design Ideas", icon: "🎨", section: "design", subtitle: "Design concepts catalog" },
];

const integrationItems = [
  { href: "/guides", label: "Guides", icon: "📖", color: "bg-blue-500" },
];

const sections = [
  { id: "research", label: "Research", count: 4 },
  { id: "analysis", label: "Analysis", count: 3 },
  { id: "presentation", label: "Presentation", count: 2 },
  { id: "design", label: "Design", count: 1 },
];

export default function SidebarFoundry() {
  const pathname = usePathname();
  const [pinnedItems, setPinnedItems] = useState<Set<string>>(new Set());
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(sections.map((s) => s.id))
  );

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

    // Load expanded sections state
    const storedSections = localStorage.getItem("expandedSections");
    if (storedSections) {
      try {
        const parsed = JSON.parse(storedSections);
        setExpandedSections(new Set(parsed));
      } catch (e) {
        console.error("Failed to parse expanded sections:", e);
      }
    }
  }, []);

  // Save pinned items to localStorage whenever they change
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("pinnedNavItems", JSON.stringify([...pinnedItems]));
    }
  }, [pinnedItems, isClient]);

  // Save expanded sections to localStorage
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("expandedSections", JSON.stringify([...expandedSections]));
    }
  }, [expandedSections, isClient]);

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

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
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
          className={`flex flex-col gap-0.5 px-3 py-2 rounded-md text-sm transition-colors ${
            isActive
              ? "bg-orange-100 text-orange-900"
              : "text-gray-700 hover:bg-gray-100"
          } ${isPinned ? "ml-0" : "ml-2"}`}
        >
          <div className="flex items-center gap-2">
            <span className="text-base">{item.icon}</span>
            <span className={isActive ? "font-medium" : ""}>{item.label}</span>
            {isPinned && (
              <span className="ml-auto text-orange-500 text-xs">📌</span>
            )}
          </div>
          {item.subtitle && !isPinned && (
            <span className="text-[11px] text-gray-400 truncate ml-6">
              {item.subtitle}
            </span>
          )}
        </Link>
        <button
          onClick={(e) => togglePin(item.href, e)}
          className={`absolute right-2 top-2 p-1 rounded transition-opacity ${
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

  const renderSection = (section: typeof sections[0]) => {
    const isExpanded = expandedSections.has(section.id);
    const sectionItems = navItems.filter((item) => item.section === section.id);

    return (
      <div key={section.id} className="mb-3">
        <button
          onClick={() => toggleSection(section.id)}
          className="flex items-center justify-between w-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500 hover:text-gray-700 transition-colors"
        >
          <div className="flex items-center gap-2">
            <span
              className={`transition-transform duration-200 ${
                isExpanded ? "rotate-90" : ""
              }`}
            >
              ▶
            </span>
            <span>{section.label}</span>
            <span className="text-[10px] text-gray-400 font-normal">
              ({section.count})
            </span>
          </div>
        </button>
        {isExpanded && (
          <div className="flex flex-col gap-0.5 mt-1">
            {sectionItems.map((item) => renderNavItem(item))}
          </div>
        )}
      </div>
    );
  };

  return (
    <nav className="w-64 shrink-0 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-sm font-bold text-orange-600 tracking-wide uppercase">
          Research HQ
        </h1>
        <p className="text-xs text-gray-500 mt-1">ThickLens</p>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {/* My Tools Section */}
        {isClient && pinnedNavItems.length > 0 && (
          <>
            <div className="mb-4">
              <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide px-3 mb-2">
                📌 My Tools
              </h2>
              <div className="flex flex-col gap-0.5">
                {pinnedNavItems.map((item) => renderNavItem(item, true))}
              </div>
            </div>
            <div className="border-t border-gray-200 my-3" />
          </>
        )}

        {/* Collapsible Sections */}
        {sections.map((section) => renderSection(section))}

        {/* Separator */}
        <div className="border-t border-gray-200 my-3" />

        {/* Integration Items */}
        <div className="flex flex-col gap-1">
          {integrationItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive
                    ? "bg-orange-100 text-orange-900 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${item.color}`} />
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <p className="text-[10px] text-gray-400 text-center">
          Powered by ThickLens
        </p>
      </div>
    </nav>
  );
}
