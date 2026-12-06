type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

interface HeadingProps {
  level?: HeadingLevel;
  className?: string;
  children: React.ReactNode;
}

const sizes: Record<HeadingLevel, string> = {
  1: "text-4xl leading-[1.05] tracking-tight",
  2: "text-xl leading-snug tracking-tight",
  3: "text-base leading-snug",
  4: "text-sm leading-snug",
  5: "text-sm leading-snug",
  6: "text-sm leading-snug",
};

export default function Heading({
  level = 1,
  className = "",
  children,
}: HeadingProps) {
  const Tag = `h${level}` as `h${HeadingLevel}`;

  return (
    <Tag className={`font-serif font-normal ${sizes[level]} ${className}`}>
      {children}
    </Tag>
  );
}
