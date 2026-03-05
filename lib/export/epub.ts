import JSZip from "jszip";
import type { BookProject } from "@/lib/types";

function chapterHtml(project: BookProject, index: number, watermark?: string) {
  const page = project.pages[index];
  const content = page.blocks
    .map((block) => {
      if (block.type === "text") return block.html;
      if (block.type === "image") return `<img src="${block.url}" alt="Illustration" />`;
      return "";
    })
    .join("\n");

  return `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml">
  <head><title>Page ${page.pageNumber}</title></head>
  <body>${watermark ? `<p style="opacity:0.5">${watermark}</p>` : ""}${content}</body>
</html>`;
}

export async function exportEpub(project: BookProject, watermark?: string) {
  const zip = new JSZip();
  zip.file("mimetype", "application/epub+zip");
  zip.file(
    "META-INF/container.xml",
    `<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`,
  );

  const navItems = project.pages
    .map(
      (page, i) =>
        `<item id="page-${page.id}" href="page-${i + 1}.xhtml" media-type="application/xhtml+xml" />`,
    )
    .join("\n");
  const spineItems = project.pages.map((_, i) => `<itemref idref="page-${project.pages[i].id}" />`).join("\n");

  zip.file(
    "OEBPS/content.opf",
    `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>${project.title}</dc:title>
    <dc:language>en</dc:language>
    <dc:identifier id="bookid">${project.id}</dc:identifier>
  </metadata>
  <manifest>${navItems}</manifest>
  <spine>${spineItems}</spine>
</package>`,
  );

  project.pages.forEach((_, idx) => {
    zip.file(`OEBPS/page-${idx + 1}.xhtml`, chapterHtml(project, idx, watermark));
  });

  const buffer = await zip.generateAsync({ type: "nodebuffer" });
  return buffer;
}
