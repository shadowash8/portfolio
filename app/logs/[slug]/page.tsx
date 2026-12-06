import Link from "next/link";
import { notFound } from "next/navigation";
import { getLogBySlug } from "@/app/lib/org";

export default async function LogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const log = await getLogBySlug(slug);

  if (!log) {
    notFound();
  }

  return (
    <article className="animate-rise">
      <Link
        href="/logs"
        className="mb-10 inline-flex text-[13px] text-muted transition-colors hover:text-foreground"
      >
        ← logs
      </Link>

      <header className="mb-8">
        <p className="text-[12.5px] text-subtle">{log.date ?? "log"}</p>
        <h1 className="mt-1.5 font-serif text-[2.4rem] leading-[1.08] tracking-tight">
          {log.title}
        </h1>
      </header>

      <div
        className="prose max-w-none text-[15.5px] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: log.content }}
      />
    </article>
  );
}
