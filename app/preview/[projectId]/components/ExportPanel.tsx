"use client";

import { useState } from "react";
import type { BookProject } from "@/lib/types";
import { runPreflight } from "@/lib/export/preflight";

interface ExportPanelProps {
  project: BookProject;
}

export function ExportPanel({ project }: ExportPanelProps) {
  const [report, setReport] = useState<string[]>([]);

  const runKdpValidation = () => {
    const messages: string[] = [];
    if (project.margins.inside < 0.5 || project.margins.outside < 0.5) {
      messages.push("Safe zone warning: text should stay at least 0.5in from all edges.");
    }
    const spineWidth = (project.pages.length / 444).toFixed(3);
    messages.push(`Estimated spine width: ${spineWidth}" (white paper baseline).`);
    messages.push("Confirm cover template matches interior trim and bleed settings.");
    setReport(messages);
  };

  const runAllPreflight = () => {
    const issues = runPreflight(project);
    setReport(
      issues.length === 0
        ? ["Preflight passed: ready for PDF/X export."]
        : issues.map((issue) => `${issue.severity.toUpperCase()}: ${issue.message}`),
    );
  };

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const exportPdf = async () => {
    const response = await fetch("/api/export/pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId: project.id }),
    });
    if (!response.ok) {
      const data = await response.json();
      setReport((data.preflight ?? []).map((item: { severity: string; message: string }) => `${item.severity}: ${item.message}`));
      return;
    }
    const blob = await response.blob();
    downloadBlob(blob, `${project.title}.pdf`);
  };

  const exportEpub = async () => {
    const response = await fetch("/api/export/epub", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId: project.id }),
    });
    if (!response.ok) return;
    const blob = await response.blob();
    downloadBlob(blob, `${project.title}.epub`);
  };

  return (
    <section className="border border-ms-border bg-white p-4">
      <h3 className="mb-2 font-semibold">Export & Validation</h3>
      <div className="flex flex-wrap gap-2">
        <button className="h-9 border border-ms-border px-3 text-sm" onClick={runAllPreflight}>
          Run PDF Preflight
        </button>
        <button className="h-9 border border-ms-border px-3 text-sm" onClick={exportPdf}>
          Export PDF/X-1a
        </button>
        <button className="h-9 border border-ms-border px-3 text-sm" onClick={exportEpub}>
          Export ePub 3
        </button>
        <button className="h-9 border border-ms-border px-3 text-sm" onClick={runKdpValidation}>
          Run KDP Validation
        </button>
      </div>
      <div className="mt-3 space-y-1 text-xs">
        {report.map((entry) => (
          <p key={entry}>{entry}</p>
        ))}
      </div>
    </section>
  );
}
