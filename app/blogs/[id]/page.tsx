"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import BackButton from "@/components/BackButton";
import type { Blog } from "@/lib/fixtures/blogs";

export default function BlogView() {
  const params = useParams<{ id: string }>();
  const [blog, setBlog] = useState<Blog | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;

    import("@/lib/localBlogs").then((mod) => {
      if (cancelled) return;
      const found =
        mod.getBlogs().find((entry) => entry.id === params.id) ?? null;
      setBlog(found);
    });

    return () => {
      cancelled = true;
    };
  }, [params.id]);

  if (blog === undefined) {
    return <div className="mx-auto max-w-3xl px-6 py-10" />;
  }

  if (!blog) {
    return (
      <article className="mx-auto max-w-3xl px-6 py-10">
        <header className="mb-6 flex items-center justify-between">
          <BackButton />
        </header>

        <div className="rounded-3xl border border-border/70 bg-card/90 p-8 shadow-sm">
          <h1 className="text-2xl font-bold tracking-tight">Blog not found</h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            This post is no longer available in local storage.
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-10">
      <header className="mb-6 flex items-center justify-between">
        <BackButton />
      </header>

      <div className="w-full overflow-hidden rounded-md">
        <Image
          src={blog.image}
          alt={blog.title}
          width={1200}
          height={420}
          loading="eager"
          unoptimized={blog.image.startsWith("data:")}
          className="h-auto w-full rounded-md object-cover"
        />
      </div>

      <h1 className="mt-6 text-3xl font-bold">{blog.title}</h1>
      <div className="mt-2 text-sm text-muted-foreground">By {blog.author}</div>

      <section className="mt-6 text-base text-muted-foreground">
        {blog.content ? (
          <div dangerouslySetInnerHTML={{ __html: blog.content }} />
        ) : (
          <p>{blog.description}</p>
        )}
      </section>
    </article>
  );
}
