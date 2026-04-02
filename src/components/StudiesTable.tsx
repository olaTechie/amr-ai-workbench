"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import type { Study } from "@/lib/types";
import StatusBadge from "./StatusBadge";

export default function StudiesTable({ data }: { data: Study[] }) {
  const router = useRouter();
  const [sorting, setSorting] = useState<SortingState>([{ id: "study_id", desc: false }]);
  const [globalFilter, setGlobalFilter] = useState("");

  const columns = useMemo<ColumnDef<Study>[]>(
    () => [
      { accessorKey: "study_id", header: "ID", size: 60 },
      { accessorKey: "first_author", header: "Author", size: 120 },
      { accessorKey: "year", header: "Year", size: 60 },
      {
        accessorKey: "pathogens",
        header: "Pathogen",
        cell: ({ getValue }) => {
          const val = getValue() as string[] | null;
          return val?.length ? (
            <span className="bg-navy text-white px-2 py-0.5 rounded text-[10px]">
              {val.length > 1 ? `${val[0]} +${val.length - 1}` : val[0]}
            </span>
          ) : (
            <span className="text-gray-300">&mdash;</span>
          );
        },
        size: 150,
      },
      { accessorKey: "ai_task", header: "AI Task", size: 150 },
      {
        accessorKey: "auroc",
        header: "AUROC",
        cell: ({ getValue }) => {
          const v = getValue() as number | null;
          return v != null ? (
            <span className={v >= 0.9 ? "font-bold text-teal" : ""}>{v.toFixed(2)}</span>
          ) : (
            <span className="text-gray-300">&mdash;</span>
          );
        },
        size: 70,
      },
      {
        accessorKey: "maturity_level",
        header: "Mat.",
        cell: ({ getValue }) => {
          const v = getValue() as number | null;
          return v != null ? (
            <span className="bg-light-blue text-navy px-2 py-0.5 rounded text-[10px] font-bold">{v}</span>
          ) : (
            <span className="text-gray-300">&mdash;</span>
          );
        },
        size: 50,
      },
      {
        accessorKey: "review_status",
        header: "Status",
        cell: ({ getValue }) => <StatusBadge status={(getValue() as string) || "pending"} />,
        size: 90,
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 50 } },
  });

  return (
    <div>
      <div className="px-4 py-2 bg-white border-b-2 border-navy flex items-center gap-3">
        <input
          type="text"
          placeholder="Search studies..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-sm w-64 focus:outline-none focus:ring-2 focus:ring-med-blue"
        />
        <span className="ml-auto text-xs font-semibold text-gray-600">
          {table.getFilteredRowModel().rows.length} / {data.length} studies
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[11px]">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id} className="bg-navy text-white">
                {hg.headers.map((h) => (
                  <th
                    key={h.id}
                    className="px-3 py-2.5 text-left font-bold cursor-pointer hover:bg-dark-blue select-none"
                    onClick={h.column.getToggleSortingHandler()}
                  >
                    {flexRender(h.column.columnDef.header, h.getContext())}
                    {{ asc: " \u2191", desc: " \u2193" }[h.column.getIsSorted() as string] ?? ""}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, i) => (
              <tr
                key={row.id}
                className={`${i % 2 === 0 ? "bg-white" : "bg-zebra"} border-b border-gray-200 cursor-pointer hover:bg-blue-50 transition-colors`}
                onClick={() => router.push(`/compare/${row.original.study_id}`)}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-3 py-2.5">
                    {cell.column.id === "study_id" ? (
                      <span className="text-navy font-bold">{flexRender(cell.column.columnDef.cell, cell.getContext())}</span>
                    ) : (
                      flexRender(cell.column.columnDef.cell, cell.getContext())
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-4 py-2 flex items-center justify-center gap-4 text-xs text-gray-500">
        <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="hover:text-navy disabled:opacity-30">
          &larr; Prev
        </button>
        <span>Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}</span>
        <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="hover:text-navy disabled:opacity-30">
          Next &rarr;
        </button>
      </div>
    </div>
  );
}
