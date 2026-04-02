"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import type { Study } from "@/lib/types";

export default function ValidationChart({ studies }: { studies: Study[] }) {
  const freq: Record<string, number> = {};
  studies.forEach((s) => {
    const v = s.validation || "NR";
    freq[v] = (freq[v] || 0) + 1;
  });
  const data = Object.entries(freq)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <XAxis dataKey="name" tick={{ fontSize: 9 }} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip />
        <Bar dataKey="count" fill="#2F5496" radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
