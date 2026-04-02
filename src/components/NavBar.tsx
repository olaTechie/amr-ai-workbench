"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  { href: "/studies", label: "Studies" },
  { href: "/analytics", label: "Analytics" },
  { href: "/export", label: "Export" },
];

export default function NavBar() {
  const pathname = usePathname();
  const { editCount } = useStore();

  return (
    <nav className="bg-navy text-white px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-lg font-bold">AMR/AI Review Workbench</span>
      </div>
      <div className="flex items-center gap-6 text-sm">
        {NAV_ITEMS.map(({ href, label }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`pb-1 transition-colors ${
                active ? "border-b-2 border-med-blue text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
      <div className="text-xs text-white/80">
        {editCount > 0 && (
          <span className="bg-amber text-white px-2 py-1 rounded-full text-xs font-bold mr-2">
            {editCount} unsaved
          </span>
        )}
        Save to GitHub
      </div>
    </nav>
  );
}
