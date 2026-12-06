import Link from "next/link";
import { getAllPosts } from "@/app/lib/org";

interface PostsListProps {
  limit?: number;
}

export default async function PostsList({ limit }: PostsListProps) {
  const posts = await getAllPosts();
  const displayedPosts = limit ? posts.slice(0, limit) : posts;

  return (
    <div className="flex flex-col">
      {displayedPosts.map((post) => (
        <Link
          key={post.slug}
          href={`/posts/${post.slug}`}
          className="group -mx-3 flex items-baseline gap-4 rounded-lg px-3 py-2 transition-colors hover:bg-card"
        >
          <span className="w-[5.5rem] shrink-0 text-[12.5px] tabular-nums text-subtle">
            {post.date}
          </span>
          <span className="flex-1 text-[15px] leading-snug underline-offset-4 group-hover:underline">
            {post.title}
          </span>
          <span className="text-[13px] text-muted opacity-0 transition-opacity group-hover:opacity-100">
            →
          </span>
        </Link>
      ))}
    </div>
  );
}
