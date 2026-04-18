import type { LucideIcon } from "lucide-react";
import { BadgeCheck, HandCoins, HeartHandshake, Utensils } from "lucide-react";

type MetricCardProps = {
  value: string;
  label: string;
  note: string;
};

const iconByMetric: Record<string, LucideIcon> = {
  "Hospitalized vulnerable people reached": HeartHandshake,
  "Elders supported with health insurance": HandCoins,
  "Elders received hygiene materials": BadgeCheck,
  "Elders supported with fortified meals": Utensils,
};

export function MetricCard({ value, label, note }: MetricCardProps) {
  const Icon = iconByMetric[label] ?? BadgeCheck;

  return (
    <article className="group rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:bg-brand-50/70 hover:shadow-lg hover:shadow-brand-200/40">
      <div className="inline-flex rounded-xl bg-accent-100 p-2 text-accent-700 transition-colors duration-300 group-hover:bg-brand-100 group-hover:text-brand-700">
        <Icon size={20} aria-hidden="true" />
      </div>
      <p className="text-3xl font-bold text-brand-700">{value}</p>
      <h3 className="mt-2 text-lg font-semibold text-brand-950">{label}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{note}</p>
    </article>
  );
}
