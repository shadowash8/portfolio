import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/app/lib/org";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="animate-rise">
      <Link
        href="/posts"
        className="mb-10 inline-flex text-[13px] text-muted transition-colors hover:text-foreground"
      >
        ← posts
      </Link>

      <header className="mb-8">
        <p className="text-[12.5px] text-subtle">{post.date ?? "post"}</p>
        <h1 className="mt-1.5 font-serif text-[2.4rem] leading-[1.08] tracking-tight">
          {post.title}
        </h1>
      </header>

      <div
        className="prose max-w-none text-[15.5px] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
