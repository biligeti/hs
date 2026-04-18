import type { LucideIcon } from "lucide-react";
import {
  Activity,
  HandHeart,
  HeartPulse,
  Megaphone,
  ShieldPlus,
  Users,
} from "lucide-react";

type ProgramCardProps = {
  title: string;
  description: string;
};

const iconByProgram: Record<string, LucideIcon> = {
  "Social Support": HandHeart,
  "Health And Wellbeing": HeartPulse,
  "Physical Activity": Activity,
  "Positive Behavior Change": Megaphone,
  "Mental Health Promotion": ShieldPlus,
  "Advocacy And Mobilization": Users,
};

export function ProgramCard({ title, description }: ProgramCardProps) {
  const Icon = iconByProgram[title] ?? HandHeart;

  return (
    <article className="group rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-300 hover:bg-accent-50/40 hover:shadow-xl hover:shadow-accent-200/45">
      <div className="inline-flex rounded-xl bg-brand-50 p-2 text-brand-700 transition-colors duration-300 group-hover:bg-accent-100 group-hover:text-accent-700">
        <Icon size={20} aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-brand-950">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">{description}</p>
      <div className="mt-4 h-1 w-12 rounded-full bg-brand-500 transition-all duration-300 group-hover:w-24 group-hover:bg-accent-500" />
    </article>
  );
}
