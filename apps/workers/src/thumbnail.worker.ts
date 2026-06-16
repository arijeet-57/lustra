import { Worker } from "bullmq";
import { connection } from "./queues";

export const thumbnailWorker = new Worker(
  "thumbnail",
  async (job) => {
    console.log(`[thumbnail] processing job ${job.id}`, job.data);
    // TODO M9: generate thumbnail from assetKey using sharp, upload to R2
  },
  { connection }
);

thumbnailWorker.on("completed", (job) => console.log(`[thumbnail] done ${job.id}`));
thumbnailWorker.on("failed", (job, err) => console.error(`[thumbnail] failed ${job?.id}`, err));
