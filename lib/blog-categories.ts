export const DEFAULT_BLOG_CATEGORY = "educational";

export const BLOG_CATEGORY_OPTIONS = [
  "educational",
  "scifi",
  "opinion",
] as const;

export const BLOG_FILTER_OPTIONS = ["All", ...BLOG_CATEGORY_OPTIONS] as const;

export type BlogCategory = (typeof BLOG_CATEGORY_OPTIONS)[number];

const BLOG_CATEGORY_ALIASES: Record<string, BlogCategory> = {
  educational: "educational",
  education: "educational",
  opinion: "opinion",
  scifi: "scifi",
  "sci-fi": "scifi",
  "sci fi": "scifi",
};

export function normalizeBlogCategory(value?: string | null): BlogCategory {
  const normalized = value?.trim().toLowerCase().replace(/\s+/g, " ") ?? "";
  return BLOG_CATEGORY_ALIASES[normalized] ?? DEFAULT_BLOG_CATEGORY;
}

export function formatBlogCategory(value?: string | null) {
  const category = normalizeBlogCategory(value);
  return category === "scifi"
    ? "SciFi"
    : `${category.charAt(0).toUpperCase()}${category.slice(1)}`;
}
