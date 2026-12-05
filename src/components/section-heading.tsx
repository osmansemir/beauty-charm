import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Small script line above the title. */
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2";
  align?: "center" | "left";
  className?: string;
};

function SectionHeading({ eyebrow, title, intro, as: Tag = "h2", align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 md:mb-12", align === "center" && "mx-auto max-w-2xl text-center", className)}>
      {eyebrow && <p className="mb-1 font-script text-3xl text-rose md:text-4xl">{eyebrow}</p>}
      <Tag className={cn(Tag === "h1" ? "text-4xl md:text-6xl" : "text-3xl md:text-5xl")}>{title}</Tag>
      {intro && <p className="mt-4 text-lg text-ink-soft">{intro}</p>}
    </div>
  );
}

export default SectionHeading;
