import PageHeader from "@/app/components/ui/page-header";
import SectionHeader from "@/app/components/ui/section-header";

const socialLinks = {
  "https://github.com/shadowash8": {
    name: "github",
    description: "this is where i code",
  },
  "mailto:shadowash8@protonmail.com": {
    name: "email",
    description: "the direct line",
  },
};

const peopleLinks = {
  "https://jvscholz.com/": {
    name: "jvscholz",
    description: "the god himself",
  },
  "https://jkwon.co/": {
    name: "jkwon",
    description: "mini james",
  },
  "https://www.youtube.com/@i_kkoh/": {
    name: "ipl",
    description: "he who too cool for a website",
  },
  "https://tokisuno.rocks/": {
    name: "tokisuno",
    description: "plays too much cs2",
  },
  "https://nibirsan.org/": {
    name: "nibirsan",
    description: "he who does everything",
  },
  "https://venusiam.vercel.app/": {
    name: "afra",
    description: "very hardworking",
  },
};

function LinkList({
  links,
}: {
  links: Record<string, { name: string; description: string }>;
}) {
  return (
    <div className="flex flex-col">
      {Object.entries(links).map(([href, { name, description }]) => (
        <a
          key={href}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
          className="group -mx-3 flex items-baseline gap-4 rounded-lg px-3 py-2.5 transition-colors hover:bg-card"
        >
          <span className="w-20 shrink-0 text-[13px] text-muted">{name}</span>
          <span className="flex-1 text-[15px] leading-snug underline-offset-4 group-hover:underline">
            {description}
          </span>
          <span className="text-[13px] text-subtle opacity-0 transition-opacity group-hover:opacity-100">
            {href.startsWith("http") ? "↗" : "→"}
          </span>
        </a>
      ))}
    </div>
  );
}

export default function LinksPage() {
  return (
    <section>
      <PageHeader
        eyebrow="elsewhere"
        title="links"
        description="the people and places i keep coming back to."
      />

      <div className="animate-rise rise-2 space-y-10">
        <div>
          <SectionHeader title="socials" />
          <LinkList links={socialLinks} />
        </div>

        <div>
          <SectionHeader title="cool people" />
          <LinkList links={peopleLinks} />
        </div>
      </div>
    </section>
  );
}
