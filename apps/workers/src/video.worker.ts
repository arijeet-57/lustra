import { Worker } from "bullmq";
import { connection } from "./queues";

export const videoWorker = new Worker(
  "video",
  async (job) => {
    console.log(`[video] processing job ${job.id}`, job.data);
    // TODO M9: extract preview frames from uploaded video, upload to R2
  },
  { connection }
);

videoWorker.on("completed", (job) => console.log(`[video] done ${job.id}`));
videoWorker.on("failed", (job, err) => console.error(`[video] failed ${job?.id}`, err));
