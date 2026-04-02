"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import type { Study } from "@/lib/types";

export default function PathogenChart({ studies }: { studies: Study[] }) {
  const freq: Record<string, number> = {};
  studies.forEach((s) => {
    (s.pathogens || []).forEach((p) => { freq[p] = (freq[p] || 0) + 1; });
  });
  const data = Object.entries(freq)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical">
        <XAxis type="number" tick={{ fontSize: 10 }} />
        <YAxis type="category" dataKey="name" tick={{ fontSize: 8 }} width={130} />
        <Tooltip />
        <Bar dataKey="count" fill="#009688" radius={[0, 2, 2, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
