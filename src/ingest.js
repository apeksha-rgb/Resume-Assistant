import {PDFLoader} from "@langchain/community/document_loaders/fs/pdf"
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters"
import {PineconeStore} from "@langchain/pinecone"
import {embeddings , pineconeIndex, namespace} from "./pinecone.js"

//load pdf
const loader =  new PDFLoader("data/RAG-Resume.pdf")
const docs = await loader.load()
console.log(docs)

//Clean stale vectors in this namespace before re-ingesting
try {
  await pineconeIndex.namespace(namespace).deleteAll();
  console.log(`Cleared namespace "${namespace}"`);
} catch (err) {
  if (err.name === "PineconeNotFoundError" || err.status === 404) {
    console.log(`Namespace "${namespace}" not found yet, skipping delete.`);
  } else {
    throw err;
  }
}



//chunks them

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 700,
    chunkOverlap: 80,

})

const chunks = await splitter.splitDocuments(docs)

console.log("chunks created", chunks)

//embeddings + store in vector db
await PineconeStore.fromDocuments( chunks,embeddings, {
    pineconeIndex, namespace
})

console.log(`Re-ingested ${chunks.length} chunks into namespace ${namespace}`)
