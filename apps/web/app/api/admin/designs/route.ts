import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@lustra/db";
import { auth } from "@/lib/auth";
import { slugify } from "@/lib/slugify";

export async function GET() {
  const designs = await prisma.design.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });
  return NextResponse.json({ designs });
}

const createSchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().max(2000).default(""),
  price: z.number().int().min(0).default(0),
  categoryId: z.string().min(1),
  liveUrl: z.string().url().optional().or(z.literal("")),
  screenshots: z.array(z.string().url()).min(1),
  techStack: z.array(z.string()).default([]),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("PUBLISHED"),
});

export async function POST(req: Request) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid request" }, { status: 400 });
  }

  const { title, description, price, categoryId, liveUrl, screenshots, techStack, status } = parsed.data;

  const baseSlug = slugify(title);
  let slug = baseSlug;
  let suffix = 1;
  while (await prisma.design.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${++suffix}`;
  }

  const design = await prisma.design.create({
    data: {
      title,
      slug,
      description,
      price,
      categoryId,
      liveUrl: liveUrl || null,
      screenshots,
      thumbnail: screenshots[0]!,
      techStack,
      status,
      creatorId: userId,
    },
  });

  return NextResponse.json({ design }, { status: 201 });
}
