import { S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";

export const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env["R2_ACCOUNT_ID"]}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env["R2_ACCESS_KEY_ID"] ?? "",
    secretAccessKey: process.env["R2_SECRET_ACCESS_KEY"] ?? "",
  },
});

const BUCKET = process.env["R2_BUCKET"] ?? "lustra-assets";
const TTL = Number(process.env["DOWNLOAD_URL_TTL_SECONDS"] ?? 900);

export async function getSignedDownloadUrl(key: string): Promise<string> {
  const command = new GetObjectCommand({ Bucket: BUCKET, Key: key });
  return getSignedUrl(r2, command, { expiresIn: TTL });
}

export async function getSignedUploadUrl(
  key: string,
  contentType: string
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    ContentType: contentType,
  });
  return getSignedUrl(r2, command, { expiresIn: 3600 });
}

export function getPublicUrl(key: string): string {
  const base = process.env["R2_PUBLIC_URL"];
  if (base) return `${base.replace(/\/$/, "")}/${key}`;
  return `https://${process.env["R2_ACCOUNT_ID"]}.r2.cloudflarestorage.com/${BUCKET}/${key}`;
}
