import Image from "next/image";
import Link from "next/link";
import PostsList from "@/app/components/posts";
import ProjectsList from "@/app/components/projects";
import Stats from "@/app/components/stats";
import LogsList from "@/app/components/logs";
import SectionHeader from "@/app/components/ui/section-header";

const heroLinks = [
  { label: "github", href: "https://github.com/shadowash8", external: true },
  { label: "email", href: "mailto:shadowash8@protonmail.com", external: false },
  { label: "links", href: "/links", external: false },
  { label: "rss", href: "/atom.xml", external: false },
];

function SectionLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="text-[13px] text-muted transition-colors hover:text-foreground"
    >
      {children}
    </Link>
  );
}

export default function HomePage() {
  return (
    <section>
      <header className="animate-rise">
        <div className="flex items-center gap-4">
          <div className="size-16 shrink-0 overflow-hidden rounded-[10px] bg-card sm:size-[72px]">
            <Image
              src="/me.jpg"
              width={512}
              height={512}
              preload
              sizes="72px"
              alt="portrait of ash"
              className="size-full object-cover"
            />
          </div>
          <div>
            <h1 className="font-serif text-[3rem] italic leading-none tracking-tight">
              ashwin
            </h1>
            <p className="mt-2 text-[14px] text-muted">
              18 / software engineer
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-3.5 text-[15.5px] leading-[1.75] text-secondary">
          <p>
            hey, im a first-year computer science student and linux tinkerer.
          </p>
          <p>
            i build the tools i need, share them with others, and run 100% on
            free software.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[14px]">
          {heroLinks.map((link) => {
            const className =
              "text-muted transition-colors hover:text-foreground";

            return link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={className}
              >
                {link.label}
              </a>
            ) : (
              <Link key={link.label} href={link.href} className={className}>
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="mt-9 overflow-hidden rounded-xl">
          <Image
            src="/aot.jpg"
            width={1280}
            height={720}
            preload
            sizes="(max-width: 672px) calc(100vw - 3rem), 592px"
            alt="black-and-white woodblock-style illustration of clouds drifting over waves"
            className="h-auto w-full invert dark:invert-0"
          />
        </div>
      </header>

      <div className="mt-16 space-y-12">
        <section className="animate-rise rise-2">
          <SectionHeader
            title="posts"
            action={<SectionLink href="/posts">all posts →</SectionLink>}
          />
          <PostsList limit={5} />
        </section>

        <section className="animate-rise rise-3">
          <SectionHeader
            title="projects"
            action={<SectionLink href="/projects">all projects →</SectionLink>}
          />
          <ProjectsList />
        </section>

        <section className="animate-rise rise-4">
          <SectionHeader
            title="logs"
            action={<SectionLink href="/logs">all logs →</SectionLink>}
          />
          <LogsList limit={4} />
        </section>

        <section>
          <SectionHeader
            title="contributions"
            action={
              <a
                href="https://github.com/shadowash8"
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-muted transition-colors hover:text-foreground"
              >
                @shadowash8 ↗
              </a>
            }
          />
          <Stats />
        </section>
      </div>
    </section>
  );
}
