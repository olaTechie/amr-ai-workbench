"use client";

import { useParams, useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { Panel, Group, Separator } from "react-resizable-panels";
import PdfViewer from "@/components/PdfViewer";
import DataPanel from "@/components/DataPanel";
import type { Study } from "@/lib/types";
import { useCallback, useEffect, useMemo } from "react";

export default function CompareView() {
  const params = useParams();
  const router = useRouter();
  const { studies, pdfIndex, narratives, loading, updateStudy } = useStore();

  const studyId = Number(params.id);
  const study = useMemo(() => studies.find((s) => s.study_id === studyId), [studies, studyId]);
  const sortedIds = useMemo(() => studies.map((s) => s.study_id).sort((a, b) => a - b), [studies]);
  const currentIdx = sortedIds.indexOf(studyId);

  const pdfUrl = pdfIndex[String(studyId)] || null;
  const narrative = narratives[String(studyId)];

  const handleFieldChange = useCallback(
    (key: keyof Study, value: unknown) => {
      updateStudy(studyId, { [key]: value } as Partial<Study>);
    },
    [studyId, updateStudy]
  );

  const handleStatusChange = useCallback(
    (status: "approved" | "flagged" | "pending") => {
      updateStudy(studyId, { review_status: status });
    },
    [studyId, updateStudy]
  );

  const goPrev = useCallback(() => {
    if (currentIdx > 0) router.push(`/compare/${sortedIds[currentIdx - 1]}`);
  }, [currentIdx, sortedIds, router]);

  const goNext = useCallback(() => {
    if (currentIdx < sortedIds.length - 1) router.push(`/compare/${sortedIds[currentIdx + 1]}`);
  }, [currentIdx, sortedIds, router]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "a" || e.key === "A") handleStatusChange("approved");
      if (e.key === "f" || e.key === "F") handleStatusChange("flagged");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goPrev, goNext, handleStatusChange]);

  if (loading) return <div className="flex items-center justify-center min-h-[60vh] text-gray-400">Loading...</div>;
  if (!study) return <div className="flex items-center justify-center min-h-[60vh] text-gray-400">Study not found</div>;

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 48px)" }}>
      {/* Navigation bar */}
      <div className="px-4 py-2 bg-dark-blue text-white text-xs flex items-center justify-between">
        <button onClick={goPrev} disabled={currentIdx <= 0} className="hover:text-light-blue disabled:opacity-30">
          Prev
        </button>
        <span>
          <strong>Study {studyId}</strong> &mdash; {study.first_author || "?"} ({study.year || "?"})
          {study.journal ? ` \u2022 ${study.journal}` : ""}
          <span className="text-white/60 ml-2">{currentIdx + 1} of {sortedIds.length}</span>
        </span>
        <button onClick={goNext} disabled={currentIdx >= sortedIds.length - 1} className="hover:text-light-blue disabled:opacity-30">
          Next
        </button>
      </div>

      {/* Split pane */}
      <Group orientation="horizontal" className="flex-1">
        <Panel defaultSize={50} minSize={30}>
          <PdfViewer url={pdfUrl} />
        </Panel>
        <Separator className="w-1 bg-med-blue hover:bg-navy cursor-col-resize" />
        <Panel defaultSize={50} minSize={30}>
          <DataPanel
            study={study}
            narrative={narrative}
            onFieldChange={handleFieldChange}
            onStatusChange={handleStatusChange}
          />
        </Panel>
      </Group>
    </div>
  );
}
