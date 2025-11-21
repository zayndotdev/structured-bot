import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { QdrantVectorStore } from "@langchain/qdrant";
import { OpenAIEmbeddings } from "@langchain/openai";
import dotenv from "dotenv";

dotenv.config();

const pdfProcessor = async (job) => {
  try {
    console.log("📩 [JOB RECEIVED]");
    console.log("Job ID:", job.id);
    console.log("Job name:", job.name);

    const data =
      typeof job.data === "string" ? JSON.parse(job.data) : job.data;
    console.log("📝 Job data:");
    console.dir(data, { depth: null });

    console.log("📄 [PDF LOADER] Loading PDF document...");
    const loader = new PDFLoader(data.path);
    const documents = await loader.load();
    console.log(`📚 Documents loaded: ${documents.length} pages`);

    if (documents.length === 0) {
      console.warn("⚠️ No documents found in PDF!");
      return { status: "empty" };
    }

    console.log("✂️ [TEXT SPLITTER] Splitting documents into chunks...");
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 500,
      chunkOverlap: 50,
    });

    let allChunks = [];

    for (const doc of documents) {
      const chunks = await splitter.splitText(doc.pageContent);
      chunks.forEach((chunk) => {
        allChunks.push({
          pageContent: chunk,
          metadata: doc.metadata || {},
        });
      });
    }
    console.log(`✅ Total chunks after splitting: ${allChunks.length}`);
    console.dir(allChunks[0], { depth: null });

    console.log("🧠 [EMBEDDINGS] Creating embeddings...");
    const embeddings = new OpenAIEmbeddings({
      apiKey: process.env.OPENAI_API_KEY,
    });

    console.log("💾 [QDRANT] Adding chunks to vector store...");
    const vectorStore = await QdrantVectorStore.fromDocuments(
      allChunks,
      embeddings,
      {
        url: "http://localhost:6333",
        collectionName: "chatbot_docs",
      }
    );

    console.log("✅ All chunks added to Qdrant collection 'chatbot_docs'");

    return { status: "done", chunks: allChunks.length };
  } catch (error) {
    console.error("❌ [WORKER ERROR]:", error);
    throw error;
  }
};

export default pdfProcessor;
