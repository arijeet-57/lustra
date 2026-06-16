import Link from "next/link";
import Image from "next/image";
import { prisma } from "@lustra/db";
import { Badge, FadeIn, StaggerList, StaggerItem } from "@lustra/ui";

export const dynamic = "force-dynamic";

export default async function BrowsePage() {
  const designs = await prisma.design.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <main className="min-h-screen text-text">
      <header className="sticky top-0 z-40 border-b border-border bg-elevated/60 backdrop-blur-2xl backdrop-saturate-200">
        <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between">
          <Link href="/" className="font-semibold text-gradient-silver tracking-tight">
            Lustra
          </Link>
          <span className="text-xs text-muted">{designs.length} designs</span>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 py-10">
        <FadeIn>
          <h1 className="text-lg font-semibold text-text mb-1">Browse designs</h1>
          <p className="text-muted text-xs mb-6">Live, deployed designs from the catalog.</p>
        </FadeIn>

        {designs.length === 0 ? (
          <div className="glass rounded-xl p-10 text-center text-sm text-muted">
            Nothing posted yet — check back soon.
          </div>
        ) : (
          <StaggerList className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {designs.map((design) => (
              <StaggerItem key={design.id}>
                <div className="glass rounded-xl overflow-hidden flex flex-col h-full">
                  <div className="relative aspect-video bg-elevated">
                    <Image
                      src={design.thumbnail}
                      alt={design.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-2 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-text text-sm truncate">{design.title}</span>
                      <Badge>{design.category.name}</Badge>
                    </div>
                    {design.description && (
                      <p className="text-xs text-muted leading-relaxed line-clamp-2">
                        {design.description}
                      </p>
                    )}
                    <div className="mt-auto pt-2">
                      {design.liveUrl ? (
                        <a
                          href={design.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="glass inline-flex h-8 px-4 rounded-md items-center text-xs font-medium text-silver hover:text-text transition-colors"
                        >
                          View live site →
                        </a>
                      ) : (
                        <span className="text-xs text-muted">No live link yet</span>
                      )}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        )}
      </section>
    </main>
  );
}
