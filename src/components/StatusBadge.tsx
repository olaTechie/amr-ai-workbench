const BADGE_STYLES = {
  approved: "bg-[#e0f2f1] text-[#00695c]",
  pending: "bg-[#fff3e0] text-[#e65100]",
  flagged: "bg-[#fce4ec] text-[#c62828]",
  excluded: "bg-gray-100 text-gray-500",
};

export default function StatusBadge({ status }: { status: string }) {
  const style = BADGE_STYLES[status as keyof typeof BADGE_STYLES] || BADGE_STYLES.pending;
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${style}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
