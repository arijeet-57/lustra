import { Worker } from "bullmq";
import { connection } from "./queues";

export const recommendationWorker = new Worker(
  "recommendation",
  async (job) => {
    console.log(`[recommendation] processing job ${job.id}`, job.data);
    // TODO M9: compute "also viewed" recommendations from purchase data
  },
  { connection }
);

recommendationWorker.on("completed", (job) => console.log(`[recommendation] done ${job.id}`));
recommendationWorker.on("failed", (job, err) => console.error(`[recommendation] failed ${job?.id}`, err));
