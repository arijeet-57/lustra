import Link from "next/link";
import { FadeIn, StaggerList, StaggerItem } from "@lustra/ui";
import { Badge } from "@lustra/ui";

const STATS = [
  { label: "Premium Designs", value: "500+" },
  { label: "Creators", value: "120+" },
  { label: "Downloads", value: "10k+" },
  { label: "Categories", value: "12" },
];

const CATEGORIES = [
  { name: "Landing Pages", count: 98 },
  { name: "Dashboards", count: 64 },
  { name: "Admin Panels", count: 47 },
  { name: "Portfolios", count: 55 },
  { name: "E-commerce", count: 38 },
  { name: "Auth Flows", count: 29 },
];

export default function HomePage() {
  return (
    <main className="min-h-screen text-text">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-elevated/60 backdrop-blur-2xl backdrop-saturate-200 shadow-[inset_0_-1px_0_rgba(255,255,255,0.4)]">
        <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between">
          <span className="font-semibold text-gradient-silver tracking-tight">
            Lustra
          </span>
          <nav className="hidden md:flex items-center gap-1">
            {["Browse", "Creators", "Pricing"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="px-3 py-1.5 text-sm rounded-md text-muted hover:text-silver hover:bg-surface transition-colors"
              >
                {item}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/auth/signin"
              className="text-sm text-muted hover:text-text transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/auth/signup"
              className="h-8 px-4 rounded-md bg-silver/30 backdrop-blur-md backdrop-saturate-200 border border-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] text-text text-sm font-medium hover:bg-silver/45 transition-colors inline-flex items-center"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-14 pb-10 overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[260px] rounded-full bg-white/25 blur-[100px]" />
        </div>

        <FadeIn>
          <Badge className="mb-4">Now in early access</Badge>
        </FadeIn>

        <FadeIn delay={0.05}>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight max-w-2xl leading-[1.1]">
            Premium UI,
            <br />
            <span className="text-gradient-silver">ready to ship.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mt-3 text-sm text-muted max-w-md leading-relaxed">
            Curated frontend designs, dashboard templates, and interactive
            experiences built for modern web apps. Buy once, ship faster.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-6 flex items-center gap-3">
            <Link
              href="/browse"
              className="h-9 px-5 rounded-lg bg-silver/30 backdrop-blur-md backdrop-saturate-200 border border-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] text-text font-semibold text-sm hover:bg-silver/45 transition-colors inline-flex items-center"
            >
              Browse designs
            </Link>
            <Link
              href="/dev"
              className="glass h-9 px-5 rounded-lg text-silver font-semibold text-sm hover:text-text transition-colors inline-flex items-center"
            >
              Component kit
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Stats */}
      <section className="bg-elevated/55 backdrop-blur-2xl backdrop-saturate-200 border-y border-border shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
        <div className="max-w-5xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-0.5">
              <span className="text-xl font-bold text-text">{s.value}</span>
              <span className="text-xs text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-5xl mx-auto px-6 py-10">
        <FadeIn>
          <h2 className="text-lg font-semibold text-text mb-1">Browse by category</h2>
          <p className="text-muted text-xs mb-5">
            Every design is production-ready and fully customizable.
          </p>
        </FadeIn>

        <StaggerList className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {CATEGORIES.map((cat) => (
            <StaggerItem key={cat.name}>
              <Link
                href={`/browse?category=${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="glass group flex items-center justify-between p-3.5 rounded-lg hover:!bg-elevated transition-all duration-200"
              >
                <span className="text-sm font-medium text-text transition-colors">
                  {cat.name}
                </span>
                <span className="text-xs text-muted">{cat.count}</span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      {/* CTA */}
      <section className="bg-elevated/55 backdrop-blur-2xl backdrop-saturate-200 border-t border-border shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
        <div className="max-w-xl mx-auto px-6 py-12 text-center">
          <FadeIn>
            <h2 className="text-xl md:text-2xl font-bold text-text mb-2">
              Built for builders.
            </h2>
            <p className="text-muted text-sm mb-6 leading-relaxed">
              Join thousands of developers who ship faster with Lustra.
              Every component is Tailwind-native, TypeScript-first, and
              finished in metallic silver by default.
            </p>
            <Link
              href="/browse"
              className="h-9 px-6 rounded-lg bg-silver/30 backdrop-blur-md backdrop-saturate-200 border border-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] text-text font-semibold text-sm hover:bg-silver/45 transition-colors inline-flex items-center"
            >
              Start browsing
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <span className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Lustra. All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            {["Terms", "Privacy", "Refund", "DMCA"].map((page) => (
              <Link
                key={page}
                href={`/legal/${page.toLowerCase()}`}
                className="text-xs text-muted hover:text-silver transition-colors"
              >
                {page}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
