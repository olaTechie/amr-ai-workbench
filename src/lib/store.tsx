"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import type { Study, Exclusion } from "./types";
import { getAllEdits, saveEdit as idbSaveEdit, clearEdits } from "./idb";

interface StoreState {
  studies: Study[];
  exclusions: Exclusion[];
  pdfIndex: Record<string, string>;
  narratives: Record<string, { r1?: string; r2?: string }>;
  editCount: number;
  loading: boolean;
  updateStudy: (studyId: number, changes: Partial<Study>) => void;
  getStudy: (studyId: number) => Study | undefined;
  refreshFromGitHub: () => Promise<void>;
}

const StoreContext = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [studies, setStudies] = useState<Study[]>([]);
  const [exclusions, setExclusions] = useState<Exclusion[]>([]);
  const [pdfIndex, setPdfIndex] = useState<Record<string, string>>({});
  const [narratives, setNarratives] = useState<Record<string, { r1?: string; r2?: string }>>({});
  const [editCount, setEditCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [studiesRes, exclRes, pdfRes, narrRes] = await Promise.all([
        fetch(`${typeof window !== "undefined" && window.location.pathname.startsWith("/amr-ai-workbench") ? "/amr-ai-workbench" : ""}/data/amr_ai_coded.json`),
        fetch(`${typeof window !== "undefined" && window.location.pathname.startsWith("/amr-ai-workbench") ? "/amr-ai-workbench" : ""}/data/exclusions.json`),
        fetch(`${typeof window !== "undefined" && window.location.pathname.startsWith("/amr-ai-workbench") ? "/amr-ai-workbench" : ""}/data/pdf_index.json`),
        fetch(`${typeof window !== "undefined" && window.location.pathname.startsWith("/amr-ai-workbench") ? "/amr-ai-workbench" : ""}/data/narratives.json`),
      ]);

      const baseStudies: Study[] = await studiesRes.json();
      const excl: Exclusion[] = await exclRes.json();
      const pdf: Record<string, string> = await pdfRes.json();
      const narr = await narrRes.json();

      // Merge with local edits
      const edits = await getAllEdits();
      const merged = baseStudies.map((s) => {
        const localEdits = edits[s.study_id];
        return localEdits ? { ...s, ...localEdits } : s;
      });

      setStudies(merged);
      setExclusions(excl);
      setPdfIndex(pdf);
      setNarratives(narr);
      setEditCount(Object.keys(edits).length);
    } catch (err) {
      console.error("Failed to load data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateStudy = useCallback((studyId: number, changes: Partial<Study>) => {
    setStudies((prev) =>
      prev.map((s) => (s.study_id === studyId ? { ...s, ...changes } : s))
    );
    idbSaveEdit(studyId, changes);
    setEditCount((c) => c + 1);
  }, []);

  const getStudy = useCallback(
    (studyId: number) => studies.find((s) => s.study_id === studyId),
    [studies]
  );

  const refreshFromGitHub = useCallback(async () => {
    await clearEdits();
    await loadData();
  }, [loadData]);

  return (
    <StoreContext.Provider
      value={{ studies, exclusions, pdfIndex, narratives, editCount, loading, updateStudy, getStudy, refreshFromGitHub }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreState {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be inside StoreProvider");
  return ctx;
}
