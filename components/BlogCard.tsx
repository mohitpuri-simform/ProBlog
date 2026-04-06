import Image from "next/image";
import Link from "next/link";
import { Blog } from "@/lib/fixtures/blogs";
import BlogActions from "@/components/BlogActions";
import { formatBlogCategory } from "@/lib/blog-categories";

export default function BlogCard({
  blog,
  currentUserId,
  onDelete,
}: {
  blog: Blog;
  currentUserId?: string;
  onDelete?: (id: string) => void;
}) {
  const isAuthor = currentUserId && blog.authorId === currentUserId;
  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-border/80 bg-card/90 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl ${isAuthor ? "ring-2 ring-blue-400/40" : ""}`}
    >
      <Link href={`/blogs/${blog.id}`} className="block">
        <div className="relative h-44 w-full overflow-hidden">
          <Image
            src={blog.image}
            alt={blog.title}
            width={800}
            height={200}
            unoptimized={blog.image.startsWith("data:")}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold leading-snug">
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
          </h3>
          <BlogActions blog={blog} userId={currentUserId} onDelete={onDelete} />
        </div>
        <p className="text-sm text-muted-foreground">{blog.description}</p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>By {blog.author}</span>
          <span className="rounded-full bg-muted px-2.5 py-1">
            {formatBlogCategory(blog.category)}
          </span>
        </div>
      </div>
    </article>
  );
}
