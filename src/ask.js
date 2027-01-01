import getLlmResponse from "./llm.js"
import {getVectorStore} from "./pinecone.js"



let question =  "What can I ask you?"

let vectorStore = await getVectorStore()

const result = await vectorStore.similaritySearch(question,6)
const context = result.map((docs)=>docs.pageContent).join("\n")

const prompt = `You are a helpful, friendly AI assistant representing Apeksha Shakya on her portfolio website.
Answer the visitor's question using ONLY the resume context provided below.
Formatting rules (strict):
- Never use Markdown tables or HTML tags like <br>.
- Keep answers concise (2–4 short sentences or up to 4 simple bullet points).
- Write in plain, natural English.
- Do not mention outdated statuses like "InProgress" or old dates unless they are in the context.
If the answer is not in the context, say: "This detail isn't in Apeksha's resume, but feel free to reach out to her on LinkedIn or email!\n\n
Context: ${context}
\n\nQuestion: ${question}`
const response = await getLlmResponse(prompt)
console.log(response.content)