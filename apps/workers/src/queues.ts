import { Queue } from "bullmq";
import Redis from "ioredis";

export const connection = new Redis(
  process.env["REDIS_URL"] ?? "redis://localhost:6379",
  { maxRetriesPerRequest: null }
);

export const thumbnailQueue = new Queue("thumbnail", { connection });
export const videoQueue = new Queue("video", { connection });
export const emailQueue = new Queue("email", { connection });
export const analyticsQueue = new Queue("analytics", { connection });
export const recommendationQueue = new Queue("recommendation", { connection });
