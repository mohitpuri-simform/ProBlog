"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import RichTextEditor from "@/components/RichTextEditor";
import {
  BLOG_CATEGORY_OPTIONS,
  formatBlogCategory,
  normalizeBlogCategory,
  type BlogCategory,
} from "@/lib/blog-categories";

type BlogEditorValues = {
  title: string;
  category: BlogCategory;
  content: string;
  description: string;
  image: string;
};

type BlogEditorFormProps = {
  mode: "create" | "edit";
  title: string;
  description: string;
  cancelHref: string;
  submitLabel: string;
  submittingLabel: string;
  initial?: Partial<BlogEditorValues>;
  onSubmit: (values: BlogEditorValues) => Promise<void>;
};

function toPlainText(value: string) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function BlogEditorForm({
  mode,
  title,
  description,
  cancelHref,
  submitLabel,
  submittingLabel,
  initial,
  onSubmit,
}: BlogEditorFormProps) {
  const [blogTitle, setBlogTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(
    normalizeBlogCategory(initial?.category),
  );
  const [content, setContent] = useState(initial?.content ?? "");
  const [image, setImage] = useState(initial?.image ?? "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setBlogTitle(initial?.title ?? "");
    setCategory(normalizeBlogCategory(initial?.category));
    setContent(initial?.content ?? "");
    setImage(initial?.image ?? "");
  }, [initial?.category, initial?.content, initial?.title, initial?.image]);

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImage(result);
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit() {
    if (!blogTitle.trim()) return;

    setLoading(true);
    try {
      const plainText = toPlainText(content);
      await onSubmit({
        title: blogTitle.trim(),
        category: normalizeBlogCategory(category),
        content,
        description: plainText.slice(0, 200),
        image,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-10">
      <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/95 shadow-2xl shadow-slate-950/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-r from-amber-300/20 via-sky-300/15 to-emerald-300/20 blur-3xl" />

        <div className="relative border-b border-border/60 px-6 py-6 sm:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-600">
                {mode === "create" ? "New Story" : "Refine Draft"}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                {title}
              </h1>
              <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
                {description}
              </p>
            </div>

            <Link
              href={cancelHref}
              className="inline-flex rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-medium text-foreground transition hover:border-sky-400 hover:text-sky-700"
            >
              Back to blogs
            </Link>
          </div>
        </div>

        <div className="relative grid gap-6 px-6 py-6 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-foreground">Title</span>
              <input
                className="w-full rounded-2xl border border-border bg-background/90 px-4 py-3 text-sm outline-none ring-4 ring-transparent transition focus:border-sky-400 focus:ring-sky-500/10"
                placeholder="A headline worth opening"
                value={blogTitle}
                onChange={(event) => setBlogTitle(event.target.value)}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-foreground">
                Category
              </span>
              <div className="relative">
                <select
                  aria-label="Category"
                  className="w-full appearance-none rounded-2xl border border-border/90 bg-background/95 px-4 py-3 pr-10 text-sm shadow-sm outline-none ring-4 ring-transparent transition focus:border-sky-400 focus:ring-sky-500/10"
                  value={category}
                  onChange={(event) =>
                    setCategory(normalizeBlogCategory(event.target.value))
                  }
                >
                  {BLOG_CATEGORY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {formatBlogCategory(option)}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-muted-foreground">
                  ▾
                </span>
              </div>
            </label>

            <RichTextEditor
              value={content}
              onChange={setContent}
              placeholder="Write the story you want people to read."
            />
          </div>

          <aside className="space-y-4 rounded-[1.5rem] border border-border/70 bg-muted/40 p-5">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
                Cover image
              </h2>
              <div className="mt-3 space-y-2">
                {image ? (
                  <div className="relative overflow-hidden rounded-2xl border border-border">
                    <Image
                      src={image}
                      alt="Cover preview"
                      width={640}
                      height={144}
                      unoptimized={image.startsWith("data:")}
                      className="h-36 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setImage("")}
                      className="absolute right-2 top-2 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-black/75"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex h-36 items-center justify-center rounded-2xl border border-dashed border-border bg-background/60">
                    <span className="text-sm text-muted-foreground">
                      No cover image selected
                    </span>
                  </div>
                )}
                <label className="block cursor-pointer">
                  <span className="inline-flex w-full items-center justify-center rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-medium transition hover:border-sky-400 hover:text-sky-700">
                    {image ? "Change image" : "Upload image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handleImageChange}
                  />
                </label>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
                Publishing notes
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Keep your opening paragraph sharp. The first 200 plain-text
                characters become the card preview on the home feed.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/80 p-4">
              <div className="text-sm font-medium text-foreground">
                Preview summary
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {toPlainText(content).slice(0, 140) ||
                  "Start typing to generate the blog preview."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={cancelHref}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-border px-4 py-2.5 text-sm font-medium transition hover:border-slate-400"
              >
                Cancel
              </Link>
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:-translate-y-0.5 hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-70"
                disabled={loading || !blogTitle.trim()}
              >
                {loading ? submittingLabel : submitLabel}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
