import Redis from "ioredis";

const globalForRedis = globalThis as unknown as { redis?: Redis };

export const redis =
  globalForRedis.redis ??
  new Redis(process.env["REDIS_URL"] ?? "redis://localhost:6379", {
    maxRetriesPerRequest: 3,
    lazyConnect: true,
  });

if (process.env["NODE_ENV"] !== "production") {
  globalForRedis.redis = redis;
}

export const CACHE_TTL = {
  search: 60 * 5,
  trending: 60 * 15,
  page: 60 * 60,
} as const;
