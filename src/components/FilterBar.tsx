"use client";

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  filters: Record<string, string>;
  onFilterChange: (key: string, value: string) => void;
  onFilterClear: (key: string) => void;
  totalShowing: number;
  totalStudies: number;
}

export default function FilterBar({
  searchTerm, onSearchChange, filters, onFilterClear, totalShowing, totalStudies,
}: FilterBarProps) {
  return (
    <div className="px-4 py-3 bg-white border-b-2 border-navy flex items-center gap-2 flex-wrap">
      <input
        type="text"
        placeholder="Search studies..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="px-3 py-1.5 border border-gray-300 rounded-md text-sm w-56 focus:outline-none focus:ring-2 focus:ring-med-blue"
      />
      {Object.entries(filters).map(([key, value]) =>
        value ? (
          <span
            key={key}
            className="px-2 py-1 bg-navy text-white text-[10px] font-semibold rounded-full cursor-pointer hover:bg-dark-blue"
            onClick={() => onFilterClear(key)}
          >
            {key}: {value} x
          </span>
        ) : null
      )}
      <span className="ml-auto text-xs font-semibold text-gray-600">
        {totalShowing} / {totalStudies} studies
      </span>
    </div>
  );
}
