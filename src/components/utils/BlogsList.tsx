import type { BlogPost } from "@/lib/blogs";
import { Icon } from "@iconify/react";

export type Post = BlogPost;

interface BlogsListProps {
    posts: BlogPost[];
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
        <ul className="space-y-2.5 lg:space-y-4 divide-y divide-neutral-200 dark:divide-neutral-800">
            {posts.map((post) => (
                <li className="py-1" key={post.id}>
                    <a
                        className="group flex items-center justify-between hover:text-custom-red transition-[color,transform] duration-150 ease-out active:scale-[0.99]"
                        href={`/posts/${post.slug}/`}
                        style={{ viewTransitionName: `post-${post.id}` }}
                    >
                        <p>
                            <span className="font-inter text-base lg:text-lg font-medium tracking-tight text-neutral-800 dark:text-neutral-200 group-hover:text-custom-red transition-colors duration-150">{post.title}</span>
                            <span className="block mt-1 text-xs text-neutral-500">
                                {new Date(post.publishedAt).toLocaleDateString("en-us", {
                                    weekday: "long",
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </span>
                        </p>
                        <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400 hidden lg:inline-flex items-center gap-1">
                            Read More <Icon icon="hugeicons:arrow-right-02" className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    );
};