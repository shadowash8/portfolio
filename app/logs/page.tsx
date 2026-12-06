import LogsList from "@/app/components/logs";
import PageHeader from "@/app/components/ui/page-header";

export default function LogsPage() {
  return (
    <section>
      <PageHeader
        eyebrow="journal"
        title="logs"
        description="me experimenting on tech and writing logs about it in emacs."
      />
      <div className="animate-rise rise-2">
        <LogsList />
      </div>
    </section>
  );
}
