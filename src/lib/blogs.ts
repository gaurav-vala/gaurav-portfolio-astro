import cachedPosts from "../data/blog-posts.json";
import fullPostsCache from "../data/blog-posts-full.json";
import { DEVTO, HASHNODE } from "@/config";
import { query as queryHashnode } from "./hashnode";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description?: string;
  publishedAt: string;
  coverImage?: {
    url: string;
  };
  readingTime?: number;
  tags?: string[];
  url?: string;
}

export interface SinglePost {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage?: {
    url: string;
  };
  author?: {
    name: string;
    profilePicture?: string;
  };
  content?: {
    html: string;
  };
  slug?: string;
  tags?: string[];
  url?: string;
}

const fullMap = fullPostsCache as Record<string, SinglePost>;

/**
 * Derive the canonical DEV.to URL for a post when no explicit url is stored.
 */
function deriveDevtoUrl(slug?: string): string | undefined {
  const cleanSlug = slug?.trim().replace(/^\/+|\/+$/g, "");
  if (!cleanSlug || !DEVTO.username) return undefined;
  return `https://dev.to/${DEVTO.username}/${cleanSlug}`;
}

/**
 * DEV.to returns tag_list as an array in list responses and as a
 * comma-separated string in single-article responses. Normalize both.
 */
function normalizeTags(value: unknown): string[] {
  const raw = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];
  return raw.map((tag) => String(tag).trim()).filter(Boolean);
}

function findCachedPostSummary(slug?: string): BlogPost | undefined {
  if (!slug) return undefined;
  const cached = cachedPosts as BlogPost[];

  const exact = cached.find((post) => post.slug === slug);
  if (exact) return exact;

  const normalized = slug.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!normalized) return undefined;
  return cached.find(
    (post) => post.slug.toLowerCase().replace(/[^a-z0-9]/g, "") === normalized,
  );
}

/**
 * Cached full posts only contain content/author metadata, so merge in the
 * canonical URL and tags from the cached article index (or derive the DEV.to
 * original URL deterministically from the slug).
 */
function enrichCachedPost(post: SinglePost, fallbackSlug?: string): SinglePost {
  const slug = post.slug || fallbackSlug;
  const summary =
    findCachedPostSummary(slug) || findCachedPostSummary(fallbackSlug);

  return {
    ...post,
    slug,
    url: post.url || summary?.url || deriveDevtoUrl(slug),
    tags: post.tags?.length ? normalizeTags(post.tags) : normalizeTags(summary?.tags),
  };
}

/**
 * Fetch all blog posts.
 * Tries DEV.to first, falls back to pre-cached articles.
 */
export async function getBlogPosts(count = 50): Promise<BlogPost[]> {
  // 1. Try DEV.to public API
  if (DEVTO.username) {
    try {
      const response = await fetch(
        `https://dev.to/api/articles?username=${DEVTO.username}`,
      );
      if (response.ok) {
        const articles = await response.json();
        if (Array.isArray(articles) && articles.length > 0) {
          return articles.slice(0, count).map((a: any) => ({
            id: String(a.id),
            title: a.title,
            slug: a.slug,
            description: a.description,
            publishedAt: a.published_at,
            coverImage: {
              url: a.cover_image || a.social_image || "",
            },
            readingTime: a.reading_time_minutes,
            tags: normalizeTags(a.tag_list),
            url: a.url,
          }));
        }
      }
    } catch (err) {
      console.warn("Could not fetch live articles from DEV.to:", err);
    }
  }

  // 2. Try Hashnode (if user has a Pro plan)
  try {
    const res = await queryHashnode({
      query: `
        query($host: String!, $count: Int!) {
          publication(host: $host) {
            posts(first: $count) {
              edges {
                node {
                  coverImage { url }
                  id
                  publishedAt
                  slug
                  title
                }
              }
            }
          }
        }
      `,
      variables: { host: HASHNODE.host, count },
    });

    const edges = res?.data?.publication?.posts?.edges;
    if (Array.isArray(edges) && edges.length > 0) {
      return edges.map((e: any) => e.node);
    }
  } catch (err) {
    // Handled
  }

  // 3. Fallback to cached articles
  return (cachedPosts as BlogPost[])
    .slice(0, count)
    .map((post) => ({
      ...post,
      url: post.url || deriveDevtoUrl(post.slug),
    }));
}

/**
 * Fetch a single blog post by slug.
 * Checks local full cache first, then DEV.to API.
 */
export async function getBlogPost(slug: string): Promise<SinglePost | null> {
  if (!slug) return null;

  // 1. Exact match in local cache
  if (fullMap[slug]) {
    return enrichCachedPost(fullMap[slug], slug);
  }

  // 2. Normalized match in local cache (ignoring punctuation/case differences)
  const normalizedTarget = slug.toLowerCase().replace(/[^a-z0-9]/g, "");
  for (const [key, post] of Object.entries(fullMap)) {
    const normalizedKey = key.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (normalizedKey === normalizedTarget) {
      return enrichCachedPost(post, slug);
    }
  }

  // 3. Try DEV.to by slug
  if (DEVTO.username) {
    try {
      const response = await fetch(
        `https://dev.to/api/articles/${DEVTO.username}/${slug}`,
      );
      if (response.ok) {
        const article = await response.json();
        if (article?.id) {
          const articleSlug = article.slug || slug;
          return {
            id: String(article.id),
            title: article.title,
            subtitle: article.description,
            description: article.description,
            publishedAt: article.published_at,
            updatedAt: article.edited_at || article.published_at,
            coverImage: {
              url: article.cover_image || article.social_image || "",
            },
            author: {
              name: article.user?.name || "Gaurav Vala",
              profilePicture: article.user?.profile_image || "/pfp.webp",
            },
            content: {
              html: article.body_html || `<p>${article.description}</p>`,
            },
            slug: articleSlug,
            tags: normalizeTags(article.tag_list),
            url: article.url || deriveDevtoUrl(articleSlug),
          };
        }
      }
    } catch (err) {
      console.warn("Could not fetch article by slug from DEV.to:", err);
    }
  }

  return null;
}
