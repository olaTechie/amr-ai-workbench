"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import type { Study } from "@/lib/types";

export default function AiTaskChart({ studies }: { studies: Study[] }) {
  const data = Object.entries(
    studies.reduce<Record<string, number>>((acc, s) => {
      const task = s.ai_task || "unknown";
      acc[task] = (acc[task] || 0) + 1;
      return acc;
    }, {})
  )
    .map(([task, count]) => ({ task, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical">
        <XAxis type="number" tick={{ fontSize: 10 }} />
        <YAxis type="category" dataKey="task" tick={{ fontSize: 9 }} width={120} />
        <Tooltip />
        <Bar dataKey="count" fill="#1B3A5C" radius={[0, 2, 2, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
