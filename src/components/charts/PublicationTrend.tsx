"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import type { Study } from "@/lib/types";

export default function PublicationTrend({ studies }: { studies: Study[] }) {
  const data = Object.entries(
    studies.reduce<Record<number, number>>((acc, s) => {
      if (s.year) acc[s.year] = (acc[s.year] || 0) + 1;
      return acc;
    }, {})
  )
    .map(([year, count]) => ({ year: Number(year), count }))
    .sort((a, b) => a.year - b.year);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <XAxis dataKey="year" tick={{ fontSize: 10 }} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip />
        <Bar dataKey="count" fill="#4472C4" radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
