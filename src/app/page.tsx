import Image from "next/image";
import { Eye, Target } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { MetricCard } from "@/components/atoms/MetricCard";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { ProgramCard } from "@/components/molecules/ProgramCard";
import { Section } from "@/components/molecules/Section";
import { focusAreas, heroStory, keyMetrics, missionVision } from "@/lib/site-content";

export default function Home() {
  return (
    <main>
      <Section tone="tint" className="relative min-h-[82vh] overflow-hidden pt-10 md:pt-14">
        <div className="absolute inset-0">
          <Image
            src="/hero.jpeg"
            alt="Hidden Souls volunteer with elder beneficiary"
            fill
            priority
            className="object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-accent-700/62" />
        </div>

        <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="rounded-3xl border border-white/20 bg-white/14 p-6 text-white backdrop-blur-sm md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-100">
              {heroStory.eyebrow}
            </p>
            <h1 className="mt-4 text-balance text-4xl font-black text-white md:text-6xl">
              {heroStory.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">
              {heroStory.narrative}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">
              {heroStory.mission}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/contact">Partner With Us</Button>
              <Button href="/programs" variant="secondary">
                Explore Programs
              </Button>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 text-white backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-100">Compassion In Action</p>
              <p className="mt-4 text-sm leading-relaxed text-white/95">
                Every visit restores dignity, improves access to essential care, and reminds elders they are seen, valued, and never forgotten.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Our Commitment"
          title="Community-Based And Data-Driven Elder Care"
          subtitle="Hidden Souls is developing a structured model for beneficiary identification, vulnerability assessment, case management, and monitoring systems."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="group rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:bg-brand-50/70 hover:shadow-lg">
            <div className="inline-flex rounded-xl bg-brand-100 p-2 text-brand-700 transition-colors duration-300 group-hover:bg-brand-200">
              <Eye size={20} aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-brand-950">Vision</h3>
            <p className="mt-3 text-slate-700">{missionVision.vision}</p>
          </article>
          <article className="group rounded-2xl border border-accent-200 bg-accent-50/60 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-400 hover:bg-accent-100/70 hover:shadow-lg hover:shadow-accent-200/40">
            <div className="inline-flex rounded-xl bg-accent-100 p-2 text-accent-700 transition-colors duration-300 group-hover:bg-accent-200">
              <Target size={20} aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-brand-950">Mission</h3>
            <p className="mt-3 text-slate-700">{missionVision.mission}</p>
          </article>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHeading
          eyebrow="Focus Areas"
          title="Services That Restore Dignity"
          subtitle="From home support to health access and advocacy, every intervention is designed to protect quality of life for elders in extreme vulnerability."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area) => (
            <ProgramCard key={area.title} title={area.title} description={area.description} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Impact"
          title="Key Achievements So Far"
          subtitle="Programs sponsored by members and volunteers have already reached thousands of vulnerable people across communities."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {keyMetrics.map((item) => (
            <MetricCard
              key={item.label}
              value={item.value}
              label={item.label}
              note={item.note}
            />
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <div className="rounded-3xl bg-accent-700 px-8 py-10 text-brand-50">
          <h2 className="text-balance text-3xl font-bold md:text-4xl">
            Join Us In Building A Rwanda Where Elders Are Seen, Respected, And Supported
          </h2>
          <p className="mt-4 max-w-3xl text-brand-100">
            Aging should never mean abandonment. Hidden Souls welcomes collaborators, donors, volunteers, and communities committed to fair and inclusive aging.
          </p>
          <div className="mt-6">
            <Button href="/contact" variant="secondary">
              Contact Hidden Souls
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
