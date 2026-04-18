type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: SectionHeadingProps) {
  return (
    <div className={center ? "text-center" : "text-left"}>
      {eyebrow ? (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent-600">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance text-3xl font-bold text-brand-950 md:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700 md:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
