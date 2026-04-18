import { Globe, Mail, Phone } from "lucide-react";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { ContactForm } from "@/components/organisms/ContactForm";
import { Section } from "@/components/molecules/Section";
import { PageHero } from "@/components/organisms/PageHero";
import { org } from "@/lib/site-content";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact Hidden Souls"
        title="Partner, Donate, Volunteer, Or Refer An Elder"
        subtitle="Every message sent here is delivered directly to our official inbox for immediate follow-up."
        imageUrl="/elder1.jpg"
        imageAlt="Support team in community collaboration"
      />

      <Section>
        <SectionHeading
          eyebrow="Contact"
          title="Start A Conversation"
          subtitle="We respond to referrals, partnerships, grants, volunteering, and strategic collaboration requests."
        />
        <div className="grid gap-8 lg:grid-cols-[1fr,1.1fr]">
          <article className="group rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:bg-brand-50/70 hover:shadow-lg">
            <h2 className="text-2xl font-bold text-brand-950">Get In Touch</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-accent-600" aria-hidden="true" />
                <span>Email: {org.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-accent-600" aria-hidden="true" />
                <span>Phone: {org.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe size={16} className="text-accent-600" aria-hidden="true" />
                <span>Website: {org.website}</span>
              </li>
            </ul>
            <p className="mt-4 text-sm text-slate-600">
              We respond to inquiries about referrals, program partnerships, grants, and community mobilization.
            </p>
          </article>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}
