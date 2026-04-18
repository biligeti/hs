import { Activity, Home, Users } from "lucide-react";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/molecules/Section";
import { PageHero } from "@/components/organisms/PageHero";
import { grandTotal, plannedBudget, statsContext } from "@/lib/site-content";

const contextIcons = [Users, Home, Activity];

export default function ConceptPaperPage() {
  return (
    <main>
      <PageHero
        eyebrow="Organisation Concept Paper"
        title="Strategic Case For Elderly Social Protection In Rwanda"
        subtitle="Hidden Souls combines national policy alignment, community delivery, and data-driven case management to improve life quality for vulnerable elders."
        imageUrl="/elder4.jpg"
        imageAlt="Caregiver assisting an older person at home"
      />

      <Section>
        <SectionHeading
          eyebrow="Rwanda Context"
          title="Why This Work Matters"
          subtitle="Rwanda has 862,929 residents aged 60+, most in rural areas and many facing poverty, isolation, and chronic illness risks."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {statsContext.map((item, index) => {
            const Icon = contextIcons[index] ?? Users;

            return (
            <article key={item.label} className="group rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-300 hover:bg-accent-50 hover:shadow-lg hover:shadow-accent-200/35">
              <div className="inline-flex rounded-xl bg-brand-100 p-2 text-brand-700 transition-colors duration-300 group-hover:bg-accent-100 group-hover:text-accent-700">
                <Icon size={20} aria-hidden="true" />
              </div>
              <p className="text-3xl font-bold text-brand-700">{item.value}</p>
              <h3 className="mt-2 font-semibold text-brand-950">{item.label}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.note}</p>
            </article>
            );
          })}
        </div>
      </Section>

      <Section tone="soft">
        <SectionHeading
          eyebrow="Planned Activities"
          title="Six-Month Budget Snapshot"
          subtitle="Estimated budget for high-priority interventions and operational support."
        />
        <div className="mt-8 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-50 text-brand-900">
              <tr>
                <th className="px-4 py-3">Activity</th>
                <th className="px-4 py-3">RWF</th>
                <th className="px-4 py-3">USD</th>
                <th className="px-4 py-3">Timeline</th>
              </tr>
            </thead>
            <tbody>
              {plannedBudget.map((item) => (
                <tr key={item.line} className="border-t border-slate-100 align-top">
                  <td className="px-4 py-3 text-slate-700">{item.line}</td>
                  <td className="px-4 py-3 font-semibold text-brand-900">{item.rwf}</td>
                  <td className="px-4 py-3 text-slate-700">{item.usd}</td>
                  <td className="px-4 py-3 text-slate-700">{item.timeline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm font-semibold text-brand-900">
          Estimated Grand Total: {grandTotal.rwf} RWF ({grandTotal.usd} USD)
        </p>
      </Section>
    </main>
  );
}
