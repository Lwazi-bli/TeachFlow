import type { BookProject } from "@/lib/types";

export interface PreflightIssue {
  severity: "error" | "warning";
  message: string;
}

export function runPreflight(project: BookProject): PreflightIssue[] {
  const issues: PreflightIssue[] = [];

  if (project.pages.length % 2 !== 0) {
    issues.push({
      severity: "warning",
      message: "Page count is odd. Print books generally require an even page count.",
    });
  }

  for (const page of project.pages) {
    for (const block of page.blocks) {
      if (block.type === "image") {
        const dpi = Number(block.metadata?.dpi ?? 300);
        if (dpi < 300) {
          issues.push({
            severity: "error",
            message: `Page ${page.pageNumber}: image "${block.id}" is below 300 DPI.`,
          });
        }
      }
      if (block.type === "text") {
        const plainLength = block.html.replace(/<[^>]*>/g, "").length;
        if (plainLength > 1800) {
          issues.push({
            severity: "warning",
            message: `Page ${page.pageNumber}: dense text may violate safe print margins.`,
          });
        }
      }
    }
  }

  const hasBleed = project.bleed !== "No bleed";
  if (!hasBleed) {
    issues.push({
      severity: "warning",
      message: "Bleed is disabled. Most commercial printers require bleed for full-page art.",
    });
  }

  return issues;
}
