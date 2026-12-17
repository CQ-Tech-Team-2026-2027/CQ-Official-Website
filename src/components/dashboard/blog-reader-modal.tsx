"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import type { WebsiteBlog } from "@/types/dashboard";

export interface BlogReaderModalProps {
  blog: WebsiteBlog | null;
  onClose: () => void;
}

export function BlogReaderModal({ blog, onClose }: BlogReaderModalProps) {
  useEffect(() => {
    if (!blog) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [blog, onClose]);

  if (!blog) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={blog.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[85dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-zinc-950 p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="rounded-full border border-[#61dca3]/35 bg-[#61dca3]/10 px-3 py-0.5 text-xs font-medium text-[#61dca3]">
              {blog.topic}
            </span>
            <h3 className="mt-2.5 text-xl font-bold text-white">
              {blog.title}
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              By {blog.author} · {blog.publishedAt} · {blog.readTimeLabel}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            className="cursor-pointer border-white/15 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
          >
            Close
          </Button>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={blog.coverUrl}
            alt={blog.title}
            className="h-48 w-full object-cover"
          />
        </div>

        <p className="mt-4 text-sm leading-relaxed whitespace-pre-wrap text-zinc-200">
          {blog.body}
        </p>
      </div>
    </div>
  );
}
