import PostsList from "@/app/components/posts";
import PageHeader from "@/app/components/ui/page-header";

export default function PostsPage() {
  return (
    <section>
      <PageHeader
        eyebrow="writing"
        title="posts"
        description="things that interest me that i want to write about."
      />
      <div className="animate-rise rise-2">
        <PostsList />
      </div>
    </section>
  );
}
