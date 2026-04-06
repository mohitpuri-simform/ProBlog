import {
  BLOG_FILTER_OPTIONS,
  normalizeBlogCategory,
  type BlogCategory,
} from "@/lib/blog-categories";

export interface Blog {
  id: string;
  title: string;
  description: string;
  image: string;
  author: string;
  authorId: string;
  category: BlogCategory;
  createdAt: string;
  content?: string;
}

export const blogs: Blog[] = [
  {
    id: "1",
    title: "Learning React Patterns",
    description:
      "A practical guide to modern React patterns for building resilient apps.",
    image: "https://picsum.photos/seed/blog-1/800/300",
    author: "A. Developer",
    authorId: "user-1",
    category: "educational",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "2",
    title: "Spaceborne Dreams",
    description: "Short sci-fi tale about a colony ship and unexpected cargo.",
    image: "https://picsum.photos/seed/blog-2/800/300",
    author: "S. Writer",
    authorId: "user-2",
    category: "scifi",
    createdAt: "2026-01-02T00:00:00.000Z",
  },
  {
    id: "3",
    title: "Teaching with Play",
    description: "How playful approaches unlock curiosity in classrooms.",
    image: "https://picsum.photos/seed/blog-3/800/300",
    author: "E. Teacher",
    authorId: "user-3",
    category: "educational",
    createdAt: "2026-01-03T00:00:00.000Z",
  },
  {
    id: "4",
    title: "Quantum Coffee",
    description: "An opinion piece on how tech culture fuels caffeine myths.",
    image: "https://picsum.photos/seed/blog-4/800/300",
    author: "R. Critic",
    authorId: "user-4",
    category: "opinion",
    createdAt: "2026-01-04T00:00:00.000Z",
  },
  {
    id: "5",
    title: "Starlight Highway",
    description: "A serialized sci-fi adventure across a neon galaxy.",
    image: "https://picsum.photos/seed/blog-5/800/300",
    author: "N. Nomad",
    authorId: "user-5",
    category: "scifi",
    createdAt: "2026-01-05T00:00:00.000Z",
  },
  {
    id: "6",
    title: "Open Questions in Learning",
    description: "Short notes on research-backed approaches to learning.",
    image: "https://picsum.photos/seed/blog-6/800/300",
    author: "L. Researcher",
    authorId: "user-6",
    category: "educational",
    createdAt: "2026-01-06T00:00:00.000Z",
  },
];

export const categories = BLOG_FILTER_OPTIONS;

export function addBlog(
  blog: Partial<Blog> & {
    authorId: string;
    title: string;
    description: string;
  },
) {
  const id = Date.now().toString();
  const newBlog: Blog = {
    id,
    title: blog.title,
    description: blog.description,
    content: blog.content,
    image: blog.image ?? "/next.svg",
    author: blog.author ?? "You",
    authorId: blog.authorId,
    category: normalizeBlogCategory(blog.category),
    createdAt: new Date().toISOString(),
  } as Blog;
  blogs.unshift(newBlog);
  return newBlog;
}

export function updateBlog(id: string, patch: Partial<Blog>) {
  const idx = blogs.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  blogs[idx] = { ...blogs[idx], ...patch } as Blog;
  return blogs[idx];
}

export function deleteBlog(id: string) {
  const idx = blogs.findIndex((b) => b.id === id);
  if (idx === -1) return false;
  blogs.splice(idx, 1);
  return true;
}
