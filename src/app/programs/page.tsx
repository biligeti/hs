import { SectionHeading } from "@/components/atoms/SectionHeading";
import { ProgramCard } from "@/components/molecules/ProgramCard";
import { Section } from "@/components/molecules/Section";
import { PageHero } from "@/components/organisms/PageHero";
import { focusAreas } from "@/lib/site-content";

export default function ProgramsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Focus Areas"
        title="Integrated Programs For Healthy Aging"
        subtitle="Our interventions combine direct support with long-term social protection and behavior change."
        imageUrl="/elder2.avif"
        imageAlt="Senior woman receiving care support"
      />

      <Section>
        <SectionHeading
          eyebrow="Focus Areas"
          title="Integrated Programs For Healthy Aging"
          subtitle="Our interventions combine direct support with long-term social protection and behavior change."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area) => (
            <ProgramCard key={area.title} title={area.title} description={area.description} />
          ))}
        </div>
      </Section>
    </main>
  );
}
