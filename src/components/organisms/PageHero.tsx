import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageUrl,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src={imageUrl} alt={imageAlt} fill className="object-cover object-center" />
        <div className="absolute inset-0 bg-brand-900/45" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl rounded-3xl border border-white/20 bg-white/10 p-6 text-white backdrop-blur-sm md:p-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent-100">{eyebrow}</p>
          <h1 className="text-balance text-3xl font-bold md:text-5xl">{title}</h1>
          <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
