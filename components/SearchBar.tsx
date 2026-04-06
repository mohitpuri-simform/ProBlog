"use client";

import { useState, useEffect } from "react";

export default function SearchBar({
  onSearch,
}: {
  onSearch: (q: string) => void;
}) {
  const [q, setQ] = useState("");

  useEffect(() => {
    const id = setTimeout(() => onSearch(q.trim()), 200);
    return () => clearTimeout(id);
  }, [q, onSearch]);

  return (
    <div className="w-full">
      <label className="sr-only">Search blogs</label>
      <input
        placeholder="Search blogs..."
        aria-label="Search blogs"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="w-full rounded-full border border-border bg-background/90 px-4 py-2.5 text-sm outline-none ring-blue-500/20 transition placeholder:text-muted-foreground/80 focus:border-blue-400 focus:ring"
      />
    </div>
  );
}
