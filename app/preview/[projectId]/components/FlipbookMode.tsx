"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { BookProject } from "@/lib/types";

export function FlipbookMode({ project }: { project: BookProject }) {
  const [index, setIndex] = useState(0);
  const current = project.pages[index];

  return (
    <section className="border border-ms-border bg-white p-4">
      <h3 className="mb-2 font-semibold">3D Flipbook Mode</h3>
      <div className="mb-3 flex items-center gap-2 text-sm">
        <button className="h-8 border border-ms-border px-2" onClick={() => setIndex((prev) => Math.max(0, prev - 1))}>
          Flip Back
        </button>
        <button
          className="h-8 border border-ms-border px-2"
          onClick={() => setIndex((prev) => Math.min(project.pages.length - 1, prev + 1))}
        >
          Flip Forward
        </button>
        <span className="text-ms-muted">Page {index + 1}</span>
      </div>

      <motion.div
        key={current?.id}
        initial={{ rotateY: 90, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 16 }}
        className="min-h-[260px] border border-ms-border bg-white p-6 shadow-md"
      >
        {current?.blocks.map((block) => {
          if (block.type === "text") {
            return <div key={block.id} className="mb-2 text-sm" dangerouslySetInnerHTML={{ __html: block.html }} />;
          }
          if (block.type === "image") return <img key={block.id} src={block.url} alt="art" className="mb-2 max-h-40" />;
          return null;
        })}
      </motion.div>
    </section>
  );
}
