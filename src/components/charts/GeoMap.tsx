"use client";
import type { Study } from "@/lib/types";

export default function GeoMap({ studies }: { studies: Study[] }) {
  const freq: Record<string, number> = {};
  studies.forEach((s) => {
    if (s.country) freq[s.country] = (freq[s.country] || 0) + 1;
  });
  const sorted = Object.entries(freq).sort(([, a], [, b]) => b - a).slice(0, 15);

  return (
    <div className="h-full overflow-y-auto text-xs">
      <div className="space-y-1.5 p-2">
        {sorted.map(([country, count]) => (
          <div key={country} className="flex items-center gap-2">
            <span className="w-24 text-right text-gray-500 truncate">{country}</span>
            <div className="flex-1 h-3 bg-gray-100 rounded">
              <div
                className="h-full bg-med-blue rounded"
                style={{ width: `${(count / sorted[0][1]) * 100}%` }}
              />
            </div>
            <span className="text-gray-400 w-6 text-right">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
