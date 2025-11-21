import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import client from "../config/openai.js";

export const chat = async (req, res) => {
  console.log("📩 [ROUTE] /chat HIT");
  
  // TODO: Get query from request body or query params in future.
  // Currently hardcoded as per original file.
  const userQuery = `What is the recommended pipeline step after splitting text into chunks?`;
  
  try {
    const embeddings = new OpenAIEmbeddings({
      apiKey: process.env.OPENAI_API_KEY,
    });
    const vectorStore = await QdrantVectorStore.fromExistingCollection(
      embeddings,
      {
        url: "http://localhost:6333",
        collectionName: "chatbot_docs",
      }
    );
    const retriever = vectorStore.asRetriever({
      k: 2,
    });

    const result = await retriever.invoke(userQuery);
    const systemPrompt = `You are a helpful AI assistant that answers questions based on provided PDF documents.

Instructions:
- Carefully read the context retrieved from the PDF documents
- Answer the user's question using ONLY the information found in the context
- If the answer is in the context, provide a clear and accurate response
- If the context does NOT contain the answer, simply say "I don't have enough information in the documents to answer that question."
- Do not make up information or use knowledge outside the provided context
- Be concise and directly address the user's question

Context from PDF documents:
${JSON.stringify(result)}`;
    
    const chatResult = await client.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userQuery },
      ],
      model: "gpt-5.1", // Kept as per original, though gpt-5.1 is likely a placeholder or custom model
      store: true,
    });

    return res.json({
      message: chatResult.choices[0].message.content,
      docs: result,
    });
  } catch (error) {
    console.error("❌ [ERROR] Chat processing failed:", error);
    return res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};
