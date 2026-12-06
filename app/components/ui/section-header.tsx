import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  action?: ReactNode;
}

export default function SectionHeader({
  title,
  action,
}: SectionHeaderProps) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-4">
      <h2 className="label">{title}</h2>
      {action}
    </div>
  );
}
