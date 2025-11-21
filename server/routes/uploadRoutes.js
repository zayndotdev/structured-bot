import express from "express";
import upload from "../config/multer.js";
import { uploadPdf } from "../controllers/uploadController.js";

const router = express.Router();

console.log("🚏 [ROUTES] Registering /upload/pdf route...");
router.post("/pdf", upload.single("pdf"), uploadPdf);

export default router;
