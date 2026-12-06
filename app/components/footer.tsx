import Link from "next/link";

const footerLinks = [
  { label: "github", href: "https://github.com/shadowash8", external: true },
  {
    label: "email",
    href: "mailto:shadowash8@protonmail.com",
    external: true,
  },
  {
    label: "source",
    href: "https://github.com/shadowash8/portfolio",
    external: true,
  },
  { label: "atom", href: "/atom.xml", external: false },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border py-5 pb-12">
      <div className="flex flex-col gap-2 text-[12.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-serif text-[14px] italic">built with love.</p>

        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {footerLinks.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ),
          )}
        </div>
      </div>
    </footer>
  );
}
