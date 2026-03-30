export interface Post {
    coverImage: {
        url: string;
    };
    id: string;
    publishedAt: string;
    slug: string;
    title: string;
}

interface BlogsListProps {
    posts: Post[];
}

export const BlogsList = ({ posts }: BlogsListProps) => {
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
                        style={{ viewTransitionName: `post-${post.id}` }}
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
};