export default function StatCard({
  value,
  label,
  color = "navy",
}: {
  value: number | string;
  label: string;
  color?: string;
}) {
  const colorMap: Record<string, string> = {
    navy: "text-navy",
    teal: "text-teal",
    amber: "text-amber",
    danger: "text-danger",
    "med-blue": "text-med-blue",
  };
  return (
    <div className="bg-white rounded-lg p-4 text-center shadow-sm">
      <div className={`text-3xl font-bold ${colorMap[color] || "text-navy"}`}>{value}</div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  );
}
