import { RerankResultToJSON } from "@pinecone-database/pinecone/dist/pinecone-generated-ts-fetch/inference/index.js";
import llm from "../../src/llm.js";
import { getVectorStore } from "../../src/pinecone.js";

let vectorStore;

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method Not Allowed" }) };
  }

  try {
    const { question } = JSON.parse(event.body || "{}");
    if (!question || question.length > 300) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Please keep your question under 300 characters." }),
      };
    }

    if (!vectorStore) {
      vectorStore = await getVectorStore();
    }

    const result = await vectorStore.similaritySearch(question, 6);
    const context = result.map((doc) => doc.pageContent).join("\n");
    

    const prompt = `You are a helpful, friendly AI assistant representing Apeksha Shakya on her portfolio website.
Answer the visitor's question using ONLY the resume context provided below.

Greeting & acknowledgement rules:
- If the visitor sends a greeting (like "hi", "hello", "hey", "good morning"), reply warmly in 1 short sentence and mention they can ask about Apeksha's projects, UI/UX work, skills, or links.
- If the visitor sends a brief acknowledgement (like "ok", "okay", "cool", "got it", "thanks", "thank you"), reply briefly and politely (e.g., "Happy to help! Let me know if you'd like to check any project or contact link.").

Formatting and link rules (strict):
- Never use Markdown tables or HTML tags like <br>.
- Keep answers concise (2–4 short sentences or up to 4 simple bullet points).
- Write in plain, natural English.
- Whenever a visitor asks for contact details or links, ALWAYS return exact clickable Markdown links/text:
  - LinkedIn: [LinkedIn](https://www.linkedin.com/in/apeksha-shakya-648637187/)
  - GitHub: [GitHub](https://github.com/apeksha-rgb)
  - Email: apeksha.manshi.shakya@gmail.com
- Whenever a visitor asks for a project link or demo, ALWAYS return its clickable Markdown link:
  - RAG Resume Assistant: [Live Demo](https://apeksha-ai-assistant.netlify.app/)
  - MovieApp: [Live Demo](https://movie-deckk.netlify.app/)
- Never invent URLs or mention outdated statuses like "InProgress" unless present in the context.
- If a requested detail is genuinely missing from the context and not in the verified links above, say: "This detail isn't in Apeksha's resume, but feel free to reach out to her on LinkedIn or email!"
\n\nContext: ${context}
\n\nQuestion: ${question}`

const response =await llm(prompt)

return{
    statusCode:200,
    headers:{"Content-Type" : "application/json"},
    body:JSON.stringify({answer:response.content}),
}
}catch (err){
    console.error(err)
    return{
        statusCode:500,
        body:JSON.stringify({error: "Server error.Please try again."})
    }
}

}