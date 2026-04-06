import { blogs as seed } from "./fixtures/blogs";
import type { Blog } from "./fixtures/blogs";
import { normalizeBlogCategory } from "./blog-categories";

const KEY = "app.blogs.v1";

function readStorage(): Blog[] {
  if (typeof window === "undefined") return seed.slice();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(seed));
      return seed.slice();
    }
    return (JSON.parse(raw) as Blog[]).map((blog) => ({
      ...blog,
      category: normalizeBlogCategory(blog.category),
    }));
  } catch {
    return seed.slice();
  }
}

function writeStorage(list: Blog[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function getBlogs(): Blog[] {
  return readStorage();
}

export function addBlogClient(
  blog: Partial<Blog> & {
    authorId: string;
    title: string;
    description: string;
  },
) {
  const list = readStorage();
  const id = Date.now().toString();
  const newBlog: Blog = {
    id,
    title: blog.title,
    description: blog.description,
    content: blog.content,
    image: blog.image || `https://picsum.photos/seed/${id}/800/300`,
    author: blog.author ?? "You",
    authorId: blog.authorId,
    category: normalizeBlogCategory(blog.category),
    createdAt: new Date().toISOString(),
  } as Blog;
  list.unshift(newBlog);
  writeStorage(list);
  return newBlog;
}

export function updateBlogClient(id: string, patch: Partial<Blog>) {
  const list = readStorage();
  const idx = list.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...patch } as Blog;
  writeStorage(list);
  return list[idx];
}

export function deleteBlogClient(id: string) {
  const list = readStorage();
  const idx = list.findIndex((b) => b.id === id);
  if (idx === -1) return false;
  list.splice(idx, 1);
  writeStorage(list);
  return true;
}
