import { query } from "@/lib/hashnode";

interface Post {
    coverImage: {
        url: string;
    };
    id: string;
    publishedAt: string;
    slug: string;
    title: string;
}

interface BlogsListProps {
    host?: string;
    count?: number;
}

const HASHNODE_HOST = "gauravvala.hashnode.dev";
const DEFAULT_POST_COUNT = 10;

async function fetchBlogPosts(host: string, count: number): Promise<Post[]> {
    const res = await query({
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
        variables: { host, count },
    });

    if (!res?.data?.publication?.posts?.edges) {
        return [];
    }

    return res.data.publication.posts.edges.map(
        (edge: { node: Post }) => edge.node
    );
}

export const BlogsList = async ({
    host = HASHNODE_HOST,
    count = DEFAULT_POST_COUNT,
}: BlogsListProps = {}) => {
    try {
        const posts = await fetchBlogPosts(host, count);

        if (posts.length === 0) {
            return (
                <div>
                    <p className="text-neutral-500">No blog posts available</p>
                </div>
            );
        }

        return (
            <ul className="space-y-2.5 lg:space-y-4 divide-y divide-neutral-800">
                {posts.map((post) => (
                    <li className="py-1" key={post.id}>
                        <a
                            className="flex items-center justify-between hover:text-custom-red transition-colors"
                            href={`/posts/${post.slug}`}
                        >
                            <p className="text-lg">
                                <span className="font-instrument text-2xl">{post.title}</span>
                                <span className="block text-xs text-neutral-600">
                                    {new Date(post.publishedAt).toLocaleDateString("en-us", {
                                        weekday: "long",
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                    })}
                                </span>
                            </p>
                            <span className="text-sm text-neutral-600 hidden lg:block">
                                Read More →
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        );
    } catch (error) {
        console.error("Failed to fetch blog posts:", error);
        return (
            <div>
                <p className="text-neutral-500">Unable to load blog posts</p>
            </div>
        );
    }
};