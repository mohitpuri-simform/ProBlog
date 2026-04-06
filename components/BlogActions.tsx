"use client";

import Link from "next/link";

export default function BlogActions({
  blog,
  userId,
  onDelete,
}: {
  blog: any;
  userId?: string;
  onDelete?: (id: string) => void;
}) {
  const isAuthor = userId && blog.authorId === userId;
  if (!isAuthor) return null;

  return (
    <div className="flex items-center gap-2">
      <Link
        href={`/blogs/${blog.id}/edit`}
        className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition hover:border-blue-400 hover:text-blue-600"
      >
        Edit
      </Link>
      <button
        className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-600 transition hover:bg-red-100"
        onClick={() => onDelete?.(blog.id)}
      >
        Delete
      </button>
    </div>
  );
}
