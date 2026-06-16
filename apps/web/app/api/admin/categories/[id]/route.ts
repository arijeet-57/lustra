import { NextResponse } from "next/server";
import { prisma } from "@lustra/db";

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const designCount = await prisma.design.count({ where: { categoryId: id } });
  if (designCount > 0) {
    return NextResponse.json(
      { error: `Category has ${designCount} design(s) — move or delete them first` },
      { status: 409 }
    );
  }

  await prisma.category.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
