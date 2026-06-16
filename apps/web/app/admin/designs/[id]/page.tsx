import { notFound } from "next/navigation";
import { prisma } from "@lustra/db";
import { DesignForm } from "../DesignForm";

export const dynamic = "force-dynamic";

export default async function EditDesignPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [design, categories] = await Promise.all([
    prisma.design.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!design) notFound();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-text">Edit design</h1>
        <p className="text-sm text-muted mt-1">{design.title}</p>
      </div>
      <DesignForm
        categories={categories}
        initial={{
          id: design.id,
          title: design.title,
          description: design.description,
          price: design.price,
          categoryId: design.categoryId,
          liveUrl: design.liveUrl ?? "",
          screenshots: design.screenshots,
          techStack: design.techStack.join(", "),
          status: design.status === "PENDING_REVIEW" || design.status === "REJECTED" ? "DRAFT" : design.status,
        }}
      />
    </div>
  );
}
