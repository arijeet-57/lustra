import { prisma } from "@lustra/db";
import { DesignForm } from "../DesignForm";

export const dynamic = "force-dynamic";

export default async function NewDesignPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-text">New design</h1>
        <p className="text-sm text-muted mt-1">
          Upload screenshots, link the deployed site, and pick a category.
        </p>
      </div>
      <DesignForm categories={categories} />
    </div>
  );
}
