import PDFDocument from "pdfkit";
import type { BookProject } from "@/lib/types";
import { runPreflight } from "@/lib/export/preflight";

export async function exportPrintReadyPdf(project: BookProject, watermark?: string) {
  const preflight = runPreflight(project);
  const fatal = preflight.filter((issue) => issue.severity === "error");
  if (fatal.length > 0) {
    return { ok: false as const, preflight };
  }

  const doc = new PDFDocument({ autoFirstPage: false, info: { Title: project.title } });
  const chunks: Buffer[] = [];
  doc.on("data", (chunk) => chunks.push(chunk as Buffer));

  for (const page of project.pages) {
    doc.addPage({ size: "LETTER", margin: 36 });
    for (const block of page.blocks) {
      if (block.type === "text") {
        const text = block.html.replace(/<[^>]+>/g, "");
        doc.font("Times-Roman").fontSize(12).fillColor("black").text(text, { lineGap: 6 });
        doc.moveDown(0.8);
      }
      if (block.type === "image") {
        doc
          .rect(doc.x, doc.y, 320, 220)
          .lineWidth(0.5)
          .strokeColor("#D1D1D1")
          .stroke()
          .fontSize(10)
          .fillColor("#605E5C")
          .text(`Illustration: ${block.url}`, doc.x + 8, doc.y + 8, {
            width: 300,
            height: 200,
          });
        doc.moveDown(12);
      }
    }
    if (watermark) {
      doc
        .font("Times-Italic")
        .fontSize(24)
        .fillColor("#D9D9D9")
        .text(watermark, 120, 380, { width: 360, align: "center" });
    }
  }

  const buffer = await new Promise<Buffer>((resolve, reject) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
    doc.end();
  });

  return { ok: true as const, buffer, preflight };
}
