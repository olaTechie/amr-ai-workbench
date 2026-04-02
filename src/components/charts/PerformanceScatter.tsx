"use client";
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import type { Study } from "@/lib/types";

export default function PerformanceScatter({ studies }: { studies: Study[] }) {
  const data = studies
    .filter((s) => s.auroc != null && s.year != null)
    .map((s) => ({ year: s.year!, auroc: s.auroc!, name: `${s.first_author} (${s.year})` }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart>
        <XAxis dataKey="year" tick={{ fontSize: 10 }} name="Year" />
        <YAxis dataKey="auroc" tick={{ fontSize: 10 }} name="AUROC" domain={[0.4, 1]} />
        <Tooltip cursor={{ strokeDasharray: "3 3" }} />
        <Scatter data={data} fill="#4472C4" />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
