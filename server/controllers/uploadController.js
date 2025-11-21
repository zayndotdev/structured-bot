import queue from "../config/queue.js";

export const uploadPdf = async (req, res) => {
  console.log("📩 [ROUTE] /upload/pdf HIT");

  console.log("📄 [UPLOAD] File received:");
  console.dir(req.file, { depth: null });

  try {
    console.log("📤 [QUEUE] Adding job to pdf-upload-queue...");

    const jobData = {
      filename: req.file.filename,
      path: req.file.path,
      destination: req.file.destination,
    };

    console.log("📝 [JOB DATA]");
    console.dir(jobData, { depth: null });

    const job = await queue.add("file-ready", JSON.stringify(jobData));

    console.log("✅ [QUEUE] Job added successfully!");
    console.log("🆔 [JOB ID]:", job.id);

    return res.json({
      message: "PDF uploaded and queued successfully!",
      file: req.file,
      jobId: job.id,
    });
  } catch (err) {
    console.error("❌ [ERROR] Failed to add job to queue:");
    console.error(err);

    return res.status(500).json({
      message: "Error processing PDF upload",
      error: err.message,
    });
  }
};
