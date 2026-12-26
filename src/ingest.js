import {PDFLoader} from "@langchain/community/document_loaders/fs/pdf"
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters"
import {PineconeStore} from "@langchain/pinecone"
import {embeddings , pineconeIndex, namespace} from "./pinecone.js"

//load pdf
const loader =  new PDFLoader("data/RAG-Resume.pdf")
const docs = await loader.load()
console.log(docs)

//chunks them

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,

})

const chunks = await splitter.splitDocuments(docs)

console.log("chunks created", chunks)

//embeddings + store in vector db
await PineconeStore.fromDocuments( chunks,embeddings, {
    pineconeIndex, namespace
})

console.log("chunks stored in vector db")
