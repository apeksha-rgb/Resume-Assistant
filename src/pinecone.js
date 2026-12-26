import { Pinecone } from '@pinecone-database/pinecone';
import dotenv from "dotenv"
import { PineconeStore , PineconeEmbeddings } from "@langchain/pinecone"
dotenv.config()

export const embeddings = new PineconeEmbeddings({
    model:"multilingual-e5-large",
}) 


const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
}); // reads PINECONE_API_KEY

export const pineconeIndex= pc.Index(process.env.PINECONE_INDEX); // reads PINECONE_INDEX

export const namespace = "novabyte-policy"

export const getVectorStore =async () =>{
    return await PineconeStore.fromExistingIndex(embeddings, 
    {pineconeIndex, 
    namespace
} )
}