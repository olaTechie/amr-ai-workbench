"use client";

import { useState } from "react";
import type { Study } from "@/lib/types";
import { getFieldsByDomain } from "@/lib/domain-config";
import EditableField from "./EditableField";

interface DomainSectionProps {
  domain: number;
  title: string;
  study: Study;
  onFieldChange: (key: keyof Study, value: unknown) => void;
}

export default function DomainSection({ domain, title, study, onFieldChange }: DomainSectionProps) {
  const [open, setOpen] = useState(true);
  const fields = getFieldsByDomain(domain);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-2 flex items-center gap-2 hover:bg-gray-50 transition-colors"
      >
        <span className="text-[10px] text-gray-400">{open ? "\u25BC" : "\u25B6"}</span>
        <span className="text-[10px] font-bold text-navy uppercase tracking-wide">
          Domain {domain}: {title}
        </span>
      </button>
      {open && (
        <div className="px-4 pb-3">
          {fields.map((f) => (
            <EditableField
              key={f.key}
              label={f.label}
              value={study[f.key]}
              type={f.type}
              options={f.options}
              onChange={(val) => onFieldChange(f.key, val)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
