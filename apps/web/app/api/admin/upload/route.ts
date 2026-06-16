import { NextResponse } from "next/server";
import { z } from "zod";
import { getSignedUploadUrl, getPublicUrl } from "@/lib/r2";

const bodySchema = z.object({
  filename: z.string().min(1),
  contentType: z.string().min(1),
});

const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/avif"]);

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { filename, contentType } = parsed.data;
  if (!ALLOWED_TYPES.has(contentType)) {
    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
  }

  const ext = filename.split(".").pop() ?? "png";
  const key = `screenshots/${crypto.randomUUID()}.${ext}`;

  const uploadUrl = await getSignedUploadUrl(key, contentType);
  const publicUrl = getPublicUrl(key);

  return NextResponse.json({ uploadUrl, publicUrl, key });
}
