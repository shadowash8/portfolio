import Link from "next/link";
import { getAllProjects } from "@/app/lib/org";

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

export default async function ProjectsList() {
  const projects = await getAllProjects();

  return (
    <div className="flex flex-col">
      {projects.map((project) => {
        const tags = parseTags(project.tags);

        return (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group -mx-3 rounded-xl px-3 py-3 transition-colors hover:bg-card"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[15px] font-medium leading-snug underline-offset-4 group-hover:underline">
                {project.title}
              </h3>
              <span className="text-[13px] text-muted opacity-0 transition-opacity group-hover:opacity-100">
                →
              </span>
            </div>

            {project.summary && (
              <p className="mt-0.5 line-clamp-2 text-[13.5px] leading-relaxed text-secondary">
                {project.summary}
              </p>
            )}

            {tags.length > 0 && (
              <p className="mt-1.5 text-[11.5px] text-subtle">
                {tags.join(" · ")}
              </p>
            )}
          </Link>
        );
      })}
    </div>
  );
}
