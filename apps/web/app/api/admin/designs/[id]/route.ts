import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@lustra/db";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const design = await prisma.design.findUnique({ where: { id }, include: { category: true } });
  if (!design) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ design });
}

const updateSchema = z.object({
  title: z.string().min(1).max(120).optional(),
  description: z.string().max(2000).optional(),
  price: z.number().int().min(0).optional(),
  categoryId: z.string().min(1).optional(),
  liveUrl: z.string().url().optional().or(z.literal("")),
  screenshots: z.array(z.string().url()).min(1).optional(),
  techStack: z.array(z.string()).optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
});

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const json = await req.json().catch(() => null);
  const parsed = updateSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid request" }, { status: 400 });
  }

  const { title, description, price, categoryId, techStack, status, screenshots, liveUrl } = parsed.data;

  const design = await prisma.design.update({
    where: { id },
    data: {
      ...(title !== undefined ? { title } : {}),
      ...(description !== undefined ? { description } : {}),
      ...(price !== undefined ? { price } : {}),
      ...(categoryId !== undefined ? { categoryId } : {}),
      ...(techStack !== undefined ? { techStack } : {}),
      ...(status !== undefined ? { status } : {}),
      ...(screenshots ? { screenshots, thumbnail: screenshots[0]! } : {}),
      ...(liveUrl !== undefined ? { liveUrl: liveUrl || null } : {}),
    },
  });

  return NextResponse.json({ design });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.design.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
