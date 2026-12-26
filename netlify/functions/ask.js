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

    const result = await vectorStore.similaritySearch(question, 3);
    const context = result.map((doc) => doc.pageContent).join("\n");

    const prompt = `You are a helpful, friendly AI assistant representing Apeksha Shakya on her portfolio website.
Answer the visitor's question using ONLY the resume context provided below.
Formatting rules (strict):
- Never use Markdown tables or HTML tags like <br>.
- Keep answers concise (2–4 short sentences or up to 4 simple bullet points).
- Write in plain, natural English.
- Do not mention outdated statuses like "InProgress" or old dates unless they are in the context.
If the answer is not in the context, say: "This detail isn't in Apeksha's resume, but feel free to reach out to her on LinkedIn or email!"\n\n
Context: ${context}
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