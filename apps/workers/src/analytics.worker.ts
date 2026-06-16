import { Worker } from "bullmq";
import { connection } from "./queues";

export const analyticsWorker = new Worker(
  "analytics",
  async (job) => {
    console.log(`[analytics] processing job ${job.id}`, job.data);
    // TODO M9: persist analytics events from Redis queue to PostgreSQL
  },
  { connection }
);

analyticsWorker.on("completed", (job) => console.log(`[analytics] done ${job.id}`));
analyticsWorker.on("failed", (job, err) => console.error(`[analytics] failed ${job?.id}`, err));
