import Link from "next/link";

export default function NotFound() {
  return (
    <section className="animate-rise py-20">
      <p className="label">404</p>
      <h1 className="mt-2 font-serif text-[2.8rem] leading-tight tracking-tight">
        page not <span className="italic">found</span>.
      </h1>
      <p className="mt-3 text-[15px] text-muted">
        the page you&apos;re looking for doesn&apos;t exist or moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex text-[13px] text-muted transition-colors hover:text-foreground"
      >
        ← back home
      </Link>
    </section>
  );
}
