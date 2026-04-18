import Link from "next/link";
import { navItems, org } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="bg-brand-950 text-brand-50">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">
            Hidden Souls
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-100/90">
            Supporting vulnerable older persons in Rwanda with dignity, evidence-driven case management, and compassionate community care.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm text-brand-100">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-brand-100">
            <li>{org.email}</li>
            <li>{org.phone}</li>
            <li>{org.website}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-900/70 py-4 text-center text-xs text-brand-200/80">
        {new Date().getFullYear()} Hidden Souls Organization. All rights reserved.
      </div>
    </footer>
  );
}
