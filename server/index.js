import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import uploadRoutes from "./routes/uploadRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();

console.log("🚀 [INIT] Starting server initialization...");

const app = express();
const PORT = process.env.PORT || 5000;

console.log("⚙️ [MIDDLEWARE] Adding global middleware...");
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/upload", uploadRoutes);
app.use("/chat", chatRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server is running on PORT: ${PORT}`);
});
console.log("✅ [INIT] Server initialization complete.");
