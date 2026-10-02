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
  publishedAt: string;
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
}

const fullMap = fullPostsCache as Record<string, SinglePost>;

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
            tags: a.tag_list || [],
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
  return (cachedPosts as BlogPost[]).slice(0, count);
}

/**
 * Fetch a single blog post by slug.
 * Checks local full cache first, then DEV.to API.
 */
export async function getBlogPost(slug: string): Promise<SinglePost | null> {
  if (!slug) return null;

  // 1. Exact match in local cache
  if (fullMap[slug]) {
    return fullMap[slug];
  }

  // 2. Fuzzy match in local cache (handling typos like 53q1 vs 53g1)
  const normalizedTarget = slug.toLowerCase().replace(/[^a-z0-9]/g, "");
  for (const [key, post] of Object.entries(fullMap)) {
    const normalizedKey = key.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (
      normalizedKey === normalizedTarget ||
      normalizedKey.slice(0, -2) === normalizedTarget.slice(0, -2) ||
      key.startsWith(slug.slice(0, Math.min(slug.length, 12)))
    ) {
      return post;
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
          return {
            id: String(article.id),
            title: article.title,
            subtitle: article.description,
            publishedAt: article.published_at,
            coverImage: {
              url: article.cover_image || article.social_image || "",
            },
            author: {
              name: article.user?.name || "Gaurav Vala",
              profilePicture: article.user?.profile_image || "/pfp1.webp",
            },
            content: {
              html: article.body_html || `<p>${article.description}</p>`,
            },
            slug: article.slug,
          };
        }
      }
    } catch (err) {
      console.warn("Could not fetch article by slug from DEV.to:", err);
    }
  }

  return null;
}
