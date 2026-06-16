import { Worker } from "bullmq";
import { connection } from "./queues";

export const emailWorker = new Worker(
  "email",
  async (job) => {
    console.log(`[email] processing job ${job.id}`, job.data);
    // TODO M9: send transactional emails (purchase receipts, upload status, etc.)
  },
  { connection }
);

emailWorker.on("completed", (job) => console.log(`[email] done ${job.id}`));
emailWorker.on("failed", (job, err) => console.error(`[email] failed ${job?.id}`, err));
