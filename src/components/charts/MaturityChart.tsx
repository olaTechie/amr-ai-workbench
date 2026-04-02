"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import type { Study } from "@/lib/types";

const COLORS = ["#D6E4F0", "#B4CDE6", "#92B5D0", "#6B9AC4", "#4472C4", "#1B3A5C"];
const LABELS = ["L1 Proof", "L2 Internal", "L3 External", "L4 Prospective", "L5 CDS", "L6 Routine"];

export default function MaturityChart({ studies }: { studies: Study[] }) {
  const counts = [0, 0, 0, 0, 0, 0];
  studies.forEach((s) => {
    if (s.maturity_level && s.maturity_level >= 1 && s.maturity_level <= 6) {
      counts[s.maturity_level - 1]++;
    }
  });
  const data = LABELS.map((label, i) => ({ label, count: counts[i] }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical">
        <XAxis type="number" tick={{ fontSize: 10 }} />
        <YAxis type="category" dataKey="label" tick={{ fontSize: 9 }} width={90} />
        <Tooltip />
        <Bar dataKey="count" radius={[0, 4, 4, 0]}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
