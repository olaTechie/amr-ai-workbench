"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { Study } from "@/lib/types";

const COLORS = ["#1B3A5C", "#4472C4", "#009688", "#FF8F00", "#C00000", "#D6E4F0", "#92B5D0"];

export default function DataTypeChart({ studies }: { studies: Study[] }) {
  const freq: Record<string, number> = {};
  studies.forEach((s) => {
    (s.data_types || []).forEach((d) => { freq[d] = (freq[d] || 0) + 1; });
  });
  const data = Object.entries(freq)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 7);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="70%" label={{ fontSize: 9 }}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip />
        <Legend wrapperStyle={{ fontSize: 10 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
