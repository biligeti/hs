import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/lib/site-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/90 backdrop-blur">
      <div className="mx-auto w-full max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo-bg.png"
              alt="Hidden Souls logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl"
              priority
            />
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-950 md:text-base">
              Hidden Souls
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-brand-700"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="rounded-full bg-accent-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-accent-600"
          >
            Support An Elder
          </Link>
        </div>

        <nav className="mt-3 flex gap-3 overflow-x-auto pb-1 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
