"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import BlogEditorForm from "@/components/BlogEditorForm";
import {
  DEFAULT_BLOG_CATEGORY,
  normalizeBlogCategory,
  type BlogCategory,
} from "@/lib/blog-categories";
import type { Blog } from "@/lib/fixtures/blogs";

type EditBlog = {
  id: string;
  title: string;
  description: string;
  content?: string;
  category: BlogCategory;
  authorId: string;
  image?: string;
};

export default function EditBlogPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = useMemo(() => params?.id ?? "", [params]);

  const [blog, setBlog] = useState<EditBlog | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<BlogCategory>(DEFAULT_BLOG_CATEGORY);
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    import("@/lib/localBlogs").then((mod) => {
      const found =
        mod.getBlogs().find((entry: Blog) => entry.id === id) ?? null;
      setBlog(found);
      if (found) {
        setTitle(found.title ?? "");
        setCategory(normalizeBlogCategory(found.category));
        setContent(found.content ?? found.description ?? "");
        setImage(found.image ?? "");
      }
    });
  }, [id]);

  const isAuthor = blog?.authorId === "user-1";

  if (!blog) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-muted-foreground">Blog not found.</p>
      </div>
    );
  }

  if (!isAuthor) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-2xl font-semibold">You cannot edit this blog</h1>
        <Link
          href="/"
          className="mt-4 inline-flex rounded-full border border-border px-4 py-2 text-sm"
        >
          Go back
        </Link>
      </div>
    );
  }

  return (
    <BlogEditorForm
      mode="edit"
      title="Edit blog"
      description="Tune the title, category, and body in the same long-form editor used for new stories."
      cancelHref="/"
      submitLabel="Save changes"
      submittingLabel="Saving..."
      initial={{ title, category, content, image }}
      onSubmit={async (values) => {
        const mod = await import("@/lib/localBlogs");
        mod.updateBlogClient(blog.id, {
          title: values.title,
          category: values.category,
          content: values.content,
          description: values.description,
          ...(values.image ? { image: values.image } : {}),
        });
        router.push("/");
      }}
    />
  );
}
