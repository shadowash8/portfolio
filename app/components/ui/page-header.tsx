import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <header className="mb-10 animate-rise rise-1">
      <p className="label">{eyebrow}</p>
      <h1 className="mt-2 font-serif text-[2.5rem] leading-[1.05] tracking-tight">
        {title}
      </h1>
      {description && (
        <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-secondary">
          {description}
        </p>
      )}
    </header>
  );
}
