"use client";

import { useState } from "react";
import { BLOG_FILTER_OPTIONS, formatBlogCategory } from "@/lib/blog-categories";

export default function CategoriesNav({
  onSelect,
}: {
  onSelect: (c: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative z-40">
      <button
        aria-haspopup="menu"
        onClick={() => setOpen((s) => !s)}
        className="rounded-full border border-border bg-background/90 px-4 py-2 text-sm font-medium transition hover:border-blue-400"
      >
        Categories
      </button>
      {open ? (
        <div className="absolute right-0 z-50 mt-2 w-52 rounded-2xl border border-border bg-card/95 p-2 shadow-2xl shadow-slate-950/15 backdrop-blur">
          {BLOG_FILTER_OPTIONS.map((c) => (
            <button
              key={c}
              onClick={() => {
                onSelect(c);
                setOpen(false);
              }}
              className="block w-full rounded-xl px-3 py-2 text-left text-sm transition hover:bg-muted"
            >
              {c === "All" ? c : formatBlogCategory(c)}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
