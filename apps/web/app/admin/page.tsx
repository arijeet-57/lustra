import Link from "next/link";
import Image from "next/image";
import { prisma } from "@lustra/db";
import { Button, Badge } from "@lustra/ui";
import { DeleteDesignButton } from "./designs/DeleteDesignButton";

export const dynamic = "force-dynamic";

const STATUS_VARIANT = {
  PUBLISHED: "success",
  DRAFT: "default",
  PENDING_REVIEW: "warning",
  REJECTED: "danger",
  ARCHIVED: "default",
} as const;

export default async function AdminDashboardPage() {
  const designs = await prisma.design.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-text">Designs</h1>
          <p className="text-sm text-muted mt-1">{designs.length} total</p>
        </div>
        <Link href="/admin/designs/new">
          <Button>New design</Button>
        </Link>
      </div>

      {designs.length === 0 ? (
        <div className="glass rounded-xl p-10 text-center text-sm text-muted">
          No designs yet. Click &ldquo;New design&rdquo; to post your first one.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {designs.map((design) => (
            <div key={design.id} className="glass rounded-xl overflow-hidden flex flex-col">
              <div className="relative aspect-video bg-elevated">
                <Image src={design.thumbnail} alt={design.title} fill className="object-cover" unoptimized />
              </div>
              <div className="p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-text text-sm truncate">{design.title}</span>
                  <Badge variant={STATUS_VARIANT[design.status]}>{design.status}</Badge>
                </div>
                <span className="text-xs text-muted">{design.category.name}</span>
                <div className="flex items-center gap-3 mt-1">
                  <Link
                    href={`/admin/designs/${design.id}`}
                    className="text-xs text-silver hover:text-text transition-colors"
                  >
                    Edit
                  </Link>
                  {design.liveUrl && (
                    <a
                      href={design.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-silver hover:text-text transition-colors"
                    >
                      View live
                    </a>
                  )}
                  <DeleteDesignButton id={design.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
