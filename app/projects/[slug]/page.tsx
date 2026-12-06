import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/app/lib/org";

function parseTags(tags: unknown): string[] {
  if (Array.isArray(tags)) {
    return tags.map(String).map((tag) => tag.trim()).filter(Boolean);
  }
  if (typeof tags === "string") {
    return tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return [];
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const tags = parseTags(project.tags);

  return (
    <article className="animate-rise">
      <Link
        href="/projects"
        className="mb-10 inline-flex text-[13px] text-muted transition-colors hover:text-foreground"
      >
        ← projects
      </Link>

      <header className="mb-8">
        <p className="text-[12.5px] text-subtle">project</p>
        <h1 className="mt-1.5 font-serif text-[2.4rem] leading-[1.08] tracking-tight">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 transition-opacity hover:opacity-60"
            >
              {project.title}
              <span className="ml-2 align-middle text-lg">↗</span>
            </a>
          ) : (
            project.title
          )}
        </h1>

        {tags.length > 0 && (
          <p className="mt-2 text-[12px] text-subtle">{tags.join(" · ")}</p>
        )}
      </header>

      <div
        className="prose max-w-none text-[15.5px] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: project.content }}
      />
    </article>
  );
}
