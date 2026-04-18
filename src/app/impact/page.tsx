import { MetricCard } from "@/components/atoms/MetricCard";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/molecules/Section";
import { PageHero } from "@/components/organisms/PageHero";
import { keyMetrics } from "@/lib/site-content";

export default function ImpactPage() {
  return (
    <main>
      <PageHero
        eyebrow="What Has Been Done"
        title="Early Results Since 2022"
        subtitle="Through partnerships, mobilization, and member-driven resources, Hidden Souls has delivered direct impact while building a stronger support ecosystem."
        imageUrl="/elder3.webp"
        imageAlt="Community team supporting elders"
      />

      <Section>
        <SectionHeading
          eyebrow="Impact"
          title="Measured Outcomes"
          subtitle="Our interventions are tracked through structured follow-up and community reporting systems."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {keyMetrics.map((metric) => (
            <MetricCard
              key={metric.label}
              value={metric.value}
              label={metric.label}
              note={metric.note}
            />
          ))}
        </div>
      </Section>
    </main>
  );
}
