"use client";

import type { Study } from "@/lib/types";
import { DOMAIN_LABELS } from "@/lib/domain-config";
import DomainSection from "./DomainSection";
import NarrativeToggle from "./NarrativeToggle";
import StatusBadge from "./StatusBadge";

interface DataPanelProps {
  study: Study;
  narrative?: { r1?: string; r2?: string };
  onFieldChange: (key: keyof Study, value: unknown) => void;
  onStatusChange: (status: "approved" | "flagged" | "pending") => void;
}

export default function DataPanel({ study, narrative, onFieldChange, onStatusChange }: DataPanelProps) {
  const status = study.review_status || "pending";

  return (
    <div className="h-full overflow-y-auto bg-white">
      {/* Status banner */}
      <div className={`px-4 py-2 flex items-center justify-between ${
        status === "approved" ? "bg-[#e0f2f1]" : status === "flagged" ? "bg-[#fce4ec]" : "bg-[#fff3e0]"
      }`}>
        <StatusBadge status={status} />
        <div className="flex gap-2">
          <button
            onClick={() => onStatusChange("approved")}
            className="px-3 py-1 bg-teal text-white text-xs rounded hover:bg-teal/80"
          >
            Approve
          </button>
          <button
            onClick={() => onStatusChange("flagged")}
            className="px-3 py-1 bg-amber text-white text-xs rounded hover:bg-amber/80"
          >
            Flag
          </button>
          <button
            onClick={() => onStatusChange("pending")}
            className="px-3 py-1 bg-gray-300 text-gray-700 text-xs rounded hover:bg-gray-400"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Domain sections */}
      {Object.entries(DOMAIN_LABELS).map(([num, label]) => (
        <DomainSection
          key={num}
          domain={Number(num)}
          title={label}
          study={study}
          onFieldChange={onFieldChange}
        />
      ))}

      {/* Narrative toggle */}
      <NarrativeToggle r1={narrative?.r1} r2={narrative?.r2} />
    </div>
  );
}
