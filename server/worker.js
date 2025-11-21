import { Worker } from "bullmq";
import dotenv from "dotenv";
import pdfProcessor from "./workers/pdfProcessor.js";

dotenv.config();

console.log("🚀 [WORKER] Starting pdf-upload-queue worker...");

const worker = new Worker("pdf-upload-queue", pdfProcessor, {
  concurrency: 1,
  connection: { host: "localhost", port: 6379 },
});

worker.on("completed", (job) => {
  console.log(`✅ [WORKER] Job ${job.id} completed successfully`);
});

worker.on("failed", (job, err) => {
  console.error(`❌ [WORKER] Job ${job?.id} failed`);
  console.error(err);
});
