"use client";

import { useMemo, useState } from "react";
import type { BookProject } from "@/lib/types";

const devices = {
  kindle: { label: "Kindle Paperwhite", width: 280, height: 380 },
  iphone: { label: "iPhone 15", width: 270, height: 540 },
  ipad: { label: "iPad Pro 11", width: 520, height: 380 },
  desktop: { label: "Desktop Monitor", width: 620, height: 360 },
} as const;

type DeviceKey = keyof typeof devices;

export function DevicePreviewer({ project }: { project: BookProject }) {
  const [device, setDevice] = useState<DeviceKey>("kindle");
  const [pageIndex, setPageIndex] = useState(0);
  const currentPage = useMemo(() => project.pages[pageIndex], [project.pages, pageIndex]);
  const frame = devices[device];

  return (
    <section className="border border-ms-border bg-white p-4">
      <div className="mb-3 flex items-center gap-2">
        <select
          className="h-9 border border-ms-border px-2 text-sm"
          value={device}
          onChange={(event) => setDevice(event.target.value as DeviceKey)}
        >
          {Object.entries(devices).map(([key, value]) => (
            <option key={key} value={key}>
              {value.label}
            </option>
          ))}
        </select>
        <button className="h-9 border border-ms-border px-2 text-sm" onClick={() => setPageIndex((p) => Math.max(0, p - 1))}>
          Previous
        </button>
        <button
          className="h-9 border border-ms-border px-2 text-sm"
          onClick={() => setPageIndex((p) => Math.min(project.pages.length - 1, p + 1))}
        >
          Next
        </button>
      </div>

      <div className="flex justify-center">
        <div className="border border-ms-border bg-black/90 p-3">
          <div style={{ width: frame.width, height: frame.height }} className="overflow-auto bg-white p-4">
            {currentPage?.blocks.map((block) => {
              if (block.type === "text") {
                return (
                  <div
                    key={block.id}
                    className="mb-3 text-sm"
                    dangerouslySetInnerHTML={{ __html: block.html }}
                  />
                );
              }
              if (block.type === "image") {
                return <img key={block.id} src={block.url} alt="illustration" className="mb-3 w-full object-cover" />;
              }
              return null;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
