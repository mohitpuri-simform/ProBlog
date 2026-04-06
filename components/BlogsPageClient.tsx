"use client";

import { useEffect, useMemo, useState } from "react";
import BlogCard from "@/components/BlogCard";
import SearchBar from "@/components/SearchBar";
import CategoriesNav from "@/components/CategoriesNav";
import CreateButton from "@/components/CreateButton";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import { getStoredPlan, type PlanTier } from "@/lib/plan";

export default function BlogsPageClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [blogs, setBlogs] = useState<any[]>([]);
  const [plan, setPlan] = useState<PlanTier>("free");
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const user = useMemo(() => ({ id: "user-1", name: "You", plan }), [plan]);

  useEffect(() => {
    let cancelled = false;
    setPlan(getStoredPlan());
    import("@/lib/localBlogs")
      .then((mod) => {
        if (!cancelled) setBlogs(mod.getBlogs());
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    return blogs.filter((b) => {
      if (category !== "All" && b.category !== category) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        b.title.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q)
      );
    });
  }, [query, category, blogs]);

  return (
    <>
      <div className="relative mx-auto max-w-6xl px-6 py-10">
        <div className="pointer-events-none absolute inset-x-8 top-0 h-40 rounded-[2rem] bg-gradient-to-r from-blue-500/20 via-sky-400/10 to-emerald-400/20 blur-2xl" />

        <section className="relative z-20 mb-8 rounded-3xl border border-border/70 bg-card/80 p-6 shadow-sm backdrop-blur">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Writer Dashboard
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight">
                Discover and publish blogs
              </h1>
            </div>
            <CreateButton user={user} onPlanChange={setPlan} />
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
            <SearchBar onSearch={setQuery} />
            <CategoriesNav onSelect={setCategory} />
          </div>
        </section>

        <div className="relative z-0 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => (
            <BlogCard
              key={b.id}
              blog={b}
              currentUserId={user.id}
              onDelete={async (id: string) => {
                setDeleteTarget(id);
                setShowDeleteConfirm(true);
              }}
            />
          ))}
        </div>
      </div>

      {showDeleteConfirm && deleteTarget && (
        <DeleteConfirmModal
          onClose={() => {
            setShowDeleteConfirm(false);
            setDeleteTarget(null);
          }}
          onConfirm={() => {
            import("@/lib/localBlogs").then((m) => {
              m.deleteBlogClient(deleteTarget as string);
              setBlogs(m.getBlogs());
              setShowDeleteConfirm(false);
              setDeleteTarget(null);
            });
          }}
        />
      )}
    </>
  );
}
