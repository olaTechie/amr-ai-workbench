export default function ProgressBar({ approved, total }: { approved: number; total: number }) {
  const pct = total > 0 ? (approved / total) * 100 : 0;
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="font-semibold">Review Progress</span>
        <span>{approved} / {total} studies approved</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full">
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal to-med-blue transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
