import ProjectsList from "@/app/components/projects";
import PageHeader from "@/app/components/ui/page-header";

export default function ProjectsPage() {
  return (
    <section>
      <PageHeader
        eyebrow="work"
        title="projects"
        description="mostly tools for my own setup that other people found useful too."
      />
      <div className="animate-rise rise-2">
        <ProjectsList />
      </div>
    </section>
  );
}
