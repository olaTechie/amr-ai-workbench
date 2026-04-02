"use client";

import { useStore } from "@/lib/store";
import ProgressBar from "@/components/ProgressBar";
import StatCard from "@/components/StatCard";

export default function Dashboard() {
  const { studies, exclusions, loading } = useStore();

  if (loading) {
    return <div className="flex items-center justify-center min-h-[60vh] text-gray-400">Loading...</div>;
  }

  const approved = studies.filter((s) => s.review_status === "approved").length;
  const pending = studies.filter((s) => !s.review_status || s.review_status === "pending").length;
  const flagged = studies.filter((s) => s.review_status === "flagged").length;
  const countries = new Set(studies.map((s) => s.country).filter(Boolean)).size;

  return (
    <>
      <ProgressBar approved={approved} total={studies.length} />
      <div className="p-6">
        <div className="grid grid-cols-6 gap-4 mb-8">
          <StatCard value={studies.length} label="Included" color="navy" />
          <StatCard value={approved} label="Approved" color="teal" />
          <StatCard value={pending} label="Pending" color="amber" />
          <StatCard value={flagged} label="Flagged" color="danger" />
          <StatCard value={exclusions.length} label="Excluded" color="danger" />
          <StatCard value={countries} label="Countries" color="med-blue" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-navy mb-2">Publication Trend</h3>
            <div className="h-40 flex items-end gap-1">
              {Object.entries(
                studies.reduce<Record<number, number>>((acc, s) => {
                  if (s.year) acc[s.year] = (acc[s.year] || 0) + 1;
                  return acc;
                }, {})
              )
                .sort(([a], [b]) => Number(a) - Number(b))
                .map(([year, count]) => (
                  <div key={year} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-med-blue rounded-t"
                      style={{ height: `${(count / studies.length) * 300}px` }}
                      title={`${year}: ${count}`}
                    />
                    <span className="text-[8px] text-gray-400 mt-1">{String(year).slice(2)}</span>
                  </div>
                ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-navy mb-2">AI Task Distribution</h3>
            <div className="space-y-2">
              {Object.entries(
                studies.reduce<Record<string, number>>((acc, s) => {
                  const task = s.ai_task || "unknown";
                  acc[task] = (acc[task] || 0) + 1;
                  return acc;
                }, {})
              )
                .sort(([, a], [, b]) => b - a)
                .slice(0, 6)
                .map(([task, count]) => (
                  <div key={task} className="flex items-center gap-2 text-xs">
                    <span className="w-36 text-right text-gray-500 truncate">{task}</span>
                    <div className="flex-1 h-3 bg-gray-100 rounded">
                      <div
                        className="h-full bg-navy rounded"
                        style={{ width: `${(count / studies.length) * 100}%` }}
                      />
                    </div>
                    <span className="text-gray-400 w-6">{count}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
