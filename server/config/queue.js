import { Queue } from "bullmq";

console.log("🔧 [QUEUE] Initializing BullMQ queue...");
const queue = new Queue("pdf-upload-queue", {
  connection: { host: "localhost", port: 6379 },
});
console.log("✅ [QUEUE] Queue initialized successfully.");

export default queue;
