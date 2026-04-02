"use client";

import { useStore } from "@/lib/store";
import StudiesTable from "@/components/StudiesTable";

export default function StudiesPage() {
  const { studies, loading } = useStore();

  if (loading) {
    return <div className="flex items-center justify-center min-h-[60vh] text-gray-400">Loading...</div>;
  }

  return <StudiesTable data={studies} />;
}
