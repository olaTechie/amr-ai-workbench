"use client";

import { useState, useRef, useEffect } from "react";
import type { FieldType } from "@/lib/types";

interface EditableFieldProps {
  label: string;
  value: unknown;
  type: FieldType;
  options?: string[];
  onChange: (value: unknown) => void;
}

export default function EditableField({ label, value, type, options, onChange }: EditableFieldProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement | HTMLSelectElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus();
  }, [editing]);

  const startEdit = () => {
    if (type === "array") {
      setDraft(Array.isArray(value) ? value.join("; ") : "");
    } else if (type === "boolean") {
      onChange(value === true ? false : value === false ? null : true);
      return;
    } else {
      setDraft(value != null ? String(value) : "");
    }
    setEditing(true);
  };

  const commitEdit = () => {
    setEditing(false);
    if (type === "number") {
      const num = parseFloat(draft);
      onChange(isNaN(num) ? null : num);
    } else if (type === "array") {
      onChange(draft ? draft.split(";").map((s) => s.trim()).filter(Boolean) : null);
    } else {
      onChange(draft || null);
    }
  };

  const displayValue = () => {
    if (value == null) return <span className="text-gray-300">&mdash;</span>;
    if (type === "boolean") return value ? "Yes" : "No";
    if (type === "array" && Array.isArray(value)) {
      return value.map((v, i) => (
        <span key={i} className="bg-[#e8edf4] text-navy px-1.5 py-0.5 rounded text-[10px] mr-1 inline-block mb-0.5">
          {v}
        </span>
      ));
    }
    if (type === "number" && typeof value === "number") {
      return value % 1 !== 0 ? value.toFixed(3) : value;
    }
    return String(value);
  };

  return (
    <div className="flex items-start gap-3 py-1">
      <span className="w-28 text-xs font-semibold text-gray-500 shrink-0 pt-0.5">{label}</span>
      <div className="flex-1 text-xs text-[#111] min-w-0">
        {editing ? (
          type === "enum" && options ? (
            <select
              ref={inputRef as React.RefObject<HTMLSelectElement>}
              value={draft}
              onChange={(e) => { setDraft(e.target.value); }}
              onBlur={commitEdit}
              className="w-full px-1 py-0.5 border border-med-blue rounded text-xs"
            >
              <option value="">&mdash;</option>
              {options.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : (
            <input
              ref={inputRef as React.RefObject<HTMLInputElement>}
              type={type === "number" ? "number" : "text"}
              step={type === "number" ? "any" : undefined}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commitEdit}
              onKeyDown={(e) => { if (e.key === "Enter") commitEdit(); if (e.key === "Escape") setEditing(false); }}
              className="w-full px-1 py-0.5 border border-med-blue rounded text-xs"
              placeholder={type === "array" ? "Semicolon-separated" : ""}
            />
          )
        ) : (
          <span className="cursor-default">{displayValue()}</span>
        )}
      </div>
      <button onClick={startEdit} className="text-med-blue hover:text-navy text-xs shrink-0" title="Edit">
        Edit
      </button>
    </div>
  );
}
