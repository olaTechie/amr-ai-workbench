"use client";

import { useState, useRef, useCallback } from "react";

export default function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const exportSvg = useCallback(() => {
    const svg = ref.current?.querySelector("svg");
    if (!svg) return;
    const blob = new Blob([svg.outerHTML], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/\s+/g, "_")}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }, [title]);

  return (
    <div
      className={`bg-white rounded-lg shadow-sm ${expanded ? "fixed inset-4 z-50 p-6" : "p-4"}`}
      ref={ref}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-semibold text-navy">{title}</h3>
        <div className="flex gap-2">
          <button onClick={exportSvg} className="text-[10px] text-gray-400 hover:text-navy">SVG ↓</button>
          <button onClick={() => setExpanded(!expanded)} className="text-[10px] text-gray-400 hover:text-navy">
            {expanded ? "\u2715" : "\u26F6"}
          </button>
        </div>
      </div>
      <div className={expanded ? "h-[calc(100%-40px)]" : "h-52"}>
        {children}
      </div>
      {expanded && <div className="fixed inset-0 bg-black/30 -z-10" onClick={() => setExpanded(false)} />}
    </div>
  );
}
