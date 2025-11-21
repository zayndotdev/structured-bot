import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Go up one level from 'config' to 'server' root
const uploadsDir = path.join(__dirname, "../uploads");
console.log("📁 [UPLOADS] Uploads directory:", uploadsDir);

if (!fs.existsSync(uploadsDir)) {
  console.log("📁 [UPLOADS] Directory not found. Creating uploads folder...");
  fs.mkdirSync(uploadsDir);
  console.log("✅ [UPLOADS] Directory created successfully.");
}

console.log("📦 [MULTER] Configuring Multer storage...");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log("📥 [MULTER] Running destination callback...");
    console.dir(file, { depth: null });
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    console.log("📥 [MULTER] Running filename callback...");
    console.log("📝 Original File Name:", file.originalname);

    const uniqueSuffix =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9)
        .toString()
        .substring(0, 5);

    const finalName = `${file.originalname}-${uniqueSuffix}.pdf`;

    console.log("🆔 [FILENAME] Generated Unique File Name:", finalName);

    cb(null, finalName);
  },
});

const upload = multer({ storage });

export default upload;
