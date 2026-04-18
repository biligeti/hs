import Image from "next/image";
import {
  Gem,
  Handshake,
  Lightbulb,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/molecules/Section";
import { PageHero } from "@/components/organisms/PageHero";
import { missionVision, org, values } from "@/lib/site-content";

const valueIconMap = {
  "Result-Oriented": ListChecks,
  Excellence: Sparkles,
  Inclusive: Users,
  Integrity: ShieldCheck,
  Partnerships: Handshake,
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Hidden Souls"
        title="A Registered Rwandan NGO Focused On Elder Dignity"
        subtitle="Hidden Souls was officially registered by Rwanda Governance Board in 2022 to protect, support, and empower people aged 60 years and above."
        imageUrl="/elder1.jpg"
        imageAlt="Elderly community members standing together"
      />

      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <article className="group rounded-2xl border border-accent-200 bg-accent-50/60 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-400 hover:bg-accent-100/70 hover:shadow-lg hover:shadow-accent-200/40">
            <div className="inline-flex rounded-xl bg-accent-100 p-2 text-accent-700">
              <Target size={20} aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-brand-950">Mission</h2>
            <p className="mt-4 text-slate-700">{missionVision.mission}</p>
          </article>
          <article className="group rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:bg-brand-50/70 hover:shadow-lg hover:shadow-brand-200/40">
            <div className="inline-flex rounded-xl bg-brand-100 p-2 text-brand-700">
              <Gem size={20} aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-brand-950">Vision</h2>
            <p className="mt-4 text-slate-700">{missionVision.vision}</p>
          </article>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHeading
          eyebrow="Core Values"
          title="How We Work"
          subtitle="We combine compassionate action with structured, transparent operations."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((value) => (
            <article
              key={value}
              className="group rounded-xl border border-brand-100 bg-white p-4 text-center text-sm font-semibold text-brand-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-300 hover:bg-accent-50"
            >
              <div className="mx-auto mb-2 inline-flex rounded-lg bg-brand-50 p-2 text-brand-700 transition-colors duration-300 group-hover:bg-accent-100 group-hover:text-accent-700">
                {(() => {
                  const Icon = valueIconMap[value as keyof typeof valueIconMap] ?? Lightbulb;
                  return <Icon size={18} aria-hidden="true" />;
                })()}
              </div>
              {value}
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-2xl bg-brand-950 p-8 text-brand-50">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-accent-300/80 bg-brand-900 shadow-md shadow-black/20">
              <Image
                src="/angel.jpg"
                alt="Angel Mutesi, Chief Executive Officer"
                width={200}
                height={200}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-200">
                Hidden Souls Leadership
              </p>
              <h3 className="mt-2 text-2xl font-bold">{org.ceo}</h3>
              <p className="text-sm text-brand-100">Chief Executive Officer</p>
              <p className="mt-3 max-w-2xl text-brand-100">
                Hidden Souls is building a resilient model for identifying vulnerable elders, coordinating care, and monitoring outcomes at scale.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
