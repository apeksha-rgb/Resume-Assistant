import express from "express";
import cors from "cors";
import llm from "./src/llm.js";
import { getVectorStore } from "./src/pinecone.js";

const app = express();
app.use(cors());
app.use(express.json());

// Server start hote hi Pinecone vector store load karein
const vectorStore = await getVectorStore();

app.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({ error: "Question required hai." });
    }

    const result = await vectorStore.similaritySearch(question, 3);
    const context = result.map((doc) => doc.pageContent).join("\n");

    const prompt = `Answer the question based on the context below. If the answer is not in the context, say "I don't know."\n\nContext: ${context}\n\nQuestion: ${question}`;

    const response = await llm(prompt);
    res.json({ answer: response.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error aaya hai." });
  }
});

app.get("/.well-known/appspecific/com.chrome.devtools.json", (req, res) => {
  res.status(204).end();
});

app.listen(3000, () => {
  console.log("Chat server running at http://localhost:3000");
});