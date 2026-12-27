![AI Resume Assistant Cover](./cover.png)

# AI Resume Assistant (Full-Stack RAG Chatbot)

An interactive Retrieval-Augmented Generation (RAG) portfolio assistant built by **Apeksha Shakya** so recruiters and visitors can query her resume in natural language instead of skimming a static PDF.

- **Live Demo:** https://apeksha-ai-assistant.netlify.app/
- **GitHub:** https://github.com/apeksha-rgb
- **LinkedIn:** https://www.linkedin.com/in/apeksha-shakya-648637187/

## Why I Built This

Static PDF resumes are easy to skim, but awkward when a recruiter wants specific answers fast—like how API keys were handled in MovieApp or what UI/UX work was delivered. I built this assistant so visitors can have a grounded conversation with my resume.

## What Problem It Solves

- **Slow discovery:** Visitors no longer have to jump across a PDF, GitHub, and live links just to piece together context.
- **Hallucinations:** Grounded retrieval keeps answers tied to resume facts instead of generic LLM guesses.
- **Dropped PDF links:** Plain text extraction can miss hyperlinks, so verified link rules keep contact and demo URLs accessible.
- **Unprotected demos:** Session limits and serverless routing protect free-tier LLM and vector quotas.

## What We Want to Achieve

- Accurate, resume-grounded answers with zero invented claims.
- Reliable clickable links for GitHub, LinkedIn, email, and live project demos.
- Polite, natural handling for short messages (`hi`, `okay`, `thanks`).
- Clean UI feedback when the 5-question demo limit is reached.

## How It Was Implemented

1. **Ingestion & Chunking (`src/ingest.js`):** Loads `data/RAG-Resume.pdf`, splits it into overlapping chunks, and creates embeddings with `multilingual-e5-large`.
2. **Vector Search (`src/pinecone.js`):** Stores and queries resume chunks in the `portfolio-rag` Pinecone index.
3. **Serverless API (`netlify/functions/ask.js`):** Handles `POST` requests, retrieves top chunks, and prompts Groq with strict grounding, greeting/acknowledgement rules, and link fallbacks.
4. **Chat UI & Guardrails (`frontend/src/App.jsx`):** React + Vite + Tailwind CSS interface with `react-markdown`, `remark-gfm`, disabled inputs, and a `Limit Reached` state.
5. **Deployment (`netlify.toml`):** Installs root RAG dependencies, builds the Vite frontend, and bundles Netlify Functions with server-side environment variables.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, `react-markdown`, `remark-gfm`
- **AI & Retrieval:** LangChain, Pinecone (`multilingual-e5-large`), Groq API
- **Backend & Hosting:** Node.js, Netlify Functions, Git, GitHub

## Local Setup

```bash
npm install
npm --prefix frontend install