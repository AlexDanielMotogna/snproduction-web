"use client";

import { useState } from "react";

/**
 * Visual preview of the upload flow (Phase 0  no real upload yet).
 * In a later phase this becomes a direct-to-storage uploader (presigned URLs
 * to Cloudflare R2 for photos, Stream direct-creator-upload for video).
 */
export function UploadPreview() {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<{ name: string; size: string }[]>([]);

  function describe(list: FileList) {
    return Array.from(list).map((f) => ({
      name: f.name,
      size: `${(f.size / (1024 * 1024)).toFixed(1)} MB`,
    }));
  }

  return (
    <div>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files?.length) setFiles(describe(e.dataTransfer.files));
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-14 text-center transition-colors ${
          dragging
            ? "border-accent bg-accent/5"
            : "border-carbon-700 hover:border-carbon-600"
        }`}
      >
        <input
          type="file"
          multiple
          accept="image/*,video/*"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) setFiles(describe(e.target.files));
          }}
        />
        <span className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-carbon-800 text-accent">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={2}>
            <path d="M12 16V4m0 0L8 8m4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" />
          </svg>
        </span>
        <p className="text-sm font-medium text-ash-200">
          Fotos und Videos hierher ziehen oder zum Auswählen klicken
        </p>
        <p className="mt-1 text-xs text-ash-400">
          Direkter Upload zum Speicher · praktisch keine Größenbeschränkung
        </p>
      </label>

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          <p className="text-xs uppercase tracking-wider text-ash-400">
            Ausgewählt ({files.length})  Demo, es wird noch nichts hochgeladen
          </p>
          {files.map((f, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-md border border-carbon-800 bg-carbon-850 px-3 py-2 text-sm"
            >
              <span className="truncate text-ash-200">{f.name}</span>
              <span className="ml-3 shrink-0 text-ash-400">{f.size}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
