"use client";

import { useStore } from "@/lib/store";
import { useState, useEffect } from "react";
import { commitJsonToGitHub } from "@/lib/github";
import { clearEdits, getMeta, saveMeta } from "@/lib/idb";
import * as XLSX from "xlsx";

export default function ExportPage() {
  const { studies, editCount, refreshFromGitHub } = useStore();
  const [token, setToken] = useState("");
  const [repo, setRepo] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Load saved settings (only in browser)
  useEffect(() => {
    if (typeof window === "undefined") return;
    getMeta("gh_token").then((t) => t && setToken(t));
    getMeta("gh_repo").then((r) => r && setRepo(r));
  });

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(studies, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "amr_ai_coded.json";
    a.click();
  };

  const downloadCsv = () => {
    const headers = Object.keys(studies[0] || {});
    const rows = studies.map((s) =>
      headers.map((h) => {
        const v = (s as unknown as Record<string, unknown>)[h];
        if (Array.isArray(v)) return v.join("; ");
        if (typeof v === "boolean") return v ? "Yes" : "No";
        return v ?? "";
      })
    );
    const csv = [headers.join(","), ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "amr_ai_coded.csv";
    a.click();
  };

  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(
      studies.map((s) => {
        const flat: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(s)) {
          flat[k] = Array.isArray(v) ? v.join("; ") : v;
        }
        return flat;
      })
    );
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Studies");
    XLSX.writeFile(wb, "amr_ai_coded.xlsx");
  };

  const saveToGitHub = async () => {
    if (!token || !repo) { setMessage("Enter token and repo first"); return; }
    setSaving(true);
    setMessage("");
    await saveMeta("gh_token", token);
    await saveMeta("gh_repo", repo);
    const [owner, repoName] = repo.split("/");
    const result = await commitJsonToGitHub(
      token, owner, repoName,
      "public/data/amr_ai_coded.json",
      JSON.stringify(studies, null, 2),
      `Update extraction data (${editCount} studies modified)`
    );
    if (result.success) {
      await clearEdits();
      await refreshFromGitHub();
      setMessage("Saved to GitHub successfully!");
    } else {
      setMessage(`Error: ${result.error}`);
    }
    setSaving(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-lg font-bold text-navy mb-6">Export & Save</h2>

      <div className="space-y-4 mb-8">
        <h3 className="text-sm font-semibold text-dark-blue">Download</h3>
        <div className="flex gap-3">
          <button onClick={downloadJson} className="px-4 py-2 bg-navy text-white rounded text-sm hover:bg-dark-blue">
            Download JSON
          </button>
          <button onClick={downloadCsv} className="px-4 py-2 bg-navy text-white rounded text-sm hover:bg-dark-blue">
            Download CSV
          </button>
          <button onClick={downloadExcel} className="px-4 py-2 bg-navy text-white rounded text-sm hover:bg-dark-blue">
            Download Excel
          </button>
        </div>
      </div>

      <div className="space-y-4 border-t pt-6">
        <h3 className="text-sm font-semibold text-dark-blue">Save to GitHub</h3>
        <p className="text-xs text-gray-500">
          Commits the current JSON (with all your edits) back to the repository.
          {editCount > 0 && <span className="text-amber font-bold ml-1">{editCount} unsaved changes</span>}
        </p>
        <div className="space-y-2">
          <input
            type="text"
            placeholder="owner/repo (e.g. uthlekan/amr-ai-workbench)"
            value={repo}
            onChange={(e) => setRepo(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
          />
          <input
            type="password"
            placeholder="GitHub Personal Access Token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
          />
          <button
            onClick={saveToGitHub}
            disabled={saving || !token || !repo}
            className="px-4 py-2 bg-teal text-white rounded text-sm hover:bg-teal/80 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save to GitHub"}
          </button>
        </div>
        {message && <p className={`text-xs ${message.startsWith("Error") ? "text-danger" : "text-teal"}`}>{message}</p>}
      </div>
    </div>
  );
}
