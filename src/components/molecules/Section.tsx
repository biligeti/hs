import { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  tone?: "white" | "soft" | "tint";
  className?: string;
};

const toneClass = {
  white: "bg-white",
  soft: "bg-slate-50",
  tint: "bg-brand-50/60",
};

export function Section({
  id,
  children,
  tone = "white",
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`${toneClass[tone]} ${className}`.trim()}>
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {children}
      </div>
    </section>
  );
}
