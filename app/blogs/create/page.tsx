"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BlogEditorForm from "@/components/BlogEditorForm";
import { getStoredPlan } from "@/lib/plan";

export default function CreateBlogPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    setIsPro(getStoredPlan() === "pro");
    setReady(true);
  }, []);

  if (!ready) {
    return <div className="mx-auto max-w-5xl px-6 py-10" />;
  }

  if (!isPro) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="overflow-hidden rounded-[2rem] border border-border/70 bg-card/95 shadow-xl shadow-slate-950/10">
          <div className="h-3 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400" />
          <div className="space-y-4 px-6 py-8 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-600">
              Pro required
            </p>
            <h1 className="text-3xl font-bold tracking-tight">
              Switch to Pro to create a new blog
            </h1>
            <p className="text-sm leading-6 text-muted-foreground sm:text-base">
              Blog creation is part of the Pro plan in this demo. Head back to
              the dashboard and upgrade, then return here.
            </p>
            <Link
              href="/"
              className="inline-flex rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-700"
            >
              Back to dashboard
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <BlogEditorForm
      mode="create"
      title="Create Blog"
      description="Build a polished post in a full workspace instead of a cramped modal. The feed preview updates from your first paragraph automatically."
      cancelHref="/"
      submitLabel="Publish blog"
      submittingLabel="Publishing..."
      onSubmit={async (values) => {
        const mod = await import("@/lib/localBlogs");
        mod.addBlogClient({
          title: values.title,
          description: values.description,
          content: values.content,
          category: values.category,
          image: values.image || undefined,
          authorId: "user-1",
          author: "You",
        });
        router.push("/");
      }}
    />
  );
}
