import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex max-w-2xl flex-col ${alignment} ${className}`}>
      {eyebrow ? (
        <span className="font-code mb-2 block text-[11px] tracking-wider text-[#6965FF] uppercase">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-2xl leading-tight font-bold tracking-tight text-[#F4F6FA] sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-[#A5ADBA]">{description}</p>
      ) : null}
    </div>
  );
}
