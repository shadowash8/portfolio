"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

const navItems = {
  "/posts": { name: "posts" },
  "/logs": { name: "logs" },
  "/projects": { name: "projects" },
  "/shots": { name: "shots" },
  "/links": { name: "links" },
  "/about": { name: "about" },
};

function NavLinks({ className = "" }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav className={className}>
      {Object.entries(navItems).map(([path, { name }]) => {
        const isActive = pathname === path || pathname.startsWith(`${path}/`);

        return (
          <Link
            key={path}
            href={path}
            aria-current={isActive ? "page" : undefined}
            className={`text-[13px] transition-colors ${
              isActive ? "text-foreground" : "text-muted hover:text-foreground"
            }`}
          >
            {name}
          </Link>
        );
      })}
    </nav>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 -mx-6 mb-14 border-b border-border/60 bg-background/90 px-6 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 py-3.5">
        <Link
          href="/"
          aria-label="A S H - home"
          className="font-serif text-[19px] italic leading-none transition-opacity hover:opacity-60"
        >
          A S H
        </Link>

        <div className="flex items-center gap-5">
          <NavLinks className="hidden items-center gap-5 sm:flex" />
          <ThemeToggle />
        </div>
      </div>

      <NavLinks className="flex items-center gap-5 pb-3 sm:hidden" />
    </header>
  );
}
