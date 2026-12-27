import { useState, useRef, useEffect } from 'react'
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import './App.css'

const INITIAL_MESSAGES =[
    {
      role:"user",
      text:"What can I ask  you?"
    },
    {
      role:"bot",
      text:"Hi! I'm Apeksha Shakya's AI assistant. You can ask me about her React & front-end projects (like MovieApp and this RAG Chatbot), her UI/UX work at MGCO Legal, her tech stack, or her education. What would you like to know?",
    },
    
  ]

function App() {
  const [messages,setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const MAX_QUESTIONS = 5;
  const [questionCount, setQuestionCount] = useState(0)
  const isLimitReached = questionCount >=MAX_QUESTIONS


  

  const handleSubmit =async (e) => {
    e.preventDefault()
    const question= input.trim()
    if(!question.trim() || loading || isLimitReached) return

    setMessages( (prev) => [...prev, {role:"user",text:question}])
    setInput("")
    setLoading(true)
    
  
  
  try{
    const res= await fetch("/.netlify/functions/ask",{
      method:"POST",
      headers:{
        "Content-Type" : "application/json"
      },
      body:JSON.stringify({question}),
    })

    const data=await res.json()
    if(!res.ok){
      throw new Error(data.error || "Request failed")
    }
    setMessages((prev) =>[
      ...prev,
      {role:"bot",
        text:data.answer || "koi jabab ni mila" }
    ])
    setQuestionCount((prev)=> prev+1)
  }catch{
    setMessages( (prev) => [
      ...prev,
      {role:"bot",
        text:"sorry, server se connect ni ho pa rha. "
      }
    ])
  }finally{
    setLoading(false)
  }
}




  return (
    <>
    < div className="mx-auto mt-10 max-w-2xl px-4 font-sans" >
      <h1 className="mb-3 text-xl font-semibold text-slate-900" >
        Chat With My Resume Assistant
      </h1>

      <div className="mb-3 flex h-[420px] flex-col gap-3 overflow-y-auto rounded-xl border border-slate-200 bg-white p-4">
        {messages.map((msg,i)=>
        msg.role === "user"?(
        <div key={i} className = "flex w-full justify-end">
          <div className="max-w-[75%] rounded-2xl rounded-br-sm
           bg-blue-600 px-3.5 py-2.5 text-sm whitespace-pre-wrap text-white">
            {msg.text}
          </div>
          </div>) : ( <div key={i} className="flex w-full items-start justify-start gap-2">
            <div className="max-w-[75%] m-4 rounded-2xl rounded-bl-sm
           bg-slate-100 px-3.5 py-2.5 text-sm whitespace-pre-wrap text-slate-900">
            <ReactMarkdown remarkPlugins={[remarkGfm]}
            components={{
              a: ({node, ...props}) => (
                <a {...props}
                target = "_blank"
                rel= "noopener noreferrer"
                className='font-medium text-blue-600 underline hover:text-blue-500'
                />
              ),
            }}
            >
           {msg.text.replace(/<br\s*\/?>/gi, "\n")}
           </ReactMarkdown>
           </div>
           </div>)
        )}
        

      </div>

      {loading && (
          <div className="flex w-full items-start justify-start gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
              AI
            </div>
            <div className="rounded-2xl rounded-bl-sm bg-slate-100 px-3.5 py-2.5 text-sm text-slate-600">
              Thinking...
            </div>
          </div>
        )}
      
      
      
      <form className="flex gap-2" onSubmit = { handleSubmit}>
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          disabled={loading || isLimitReached}
          placeholder={isLimitReached ? "You have exceeded the 5-question demo Limit." : "Ask your question ..."}
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
        />
        <button type= "submit" 
        
        disabled={loading || isLimitReached}
        
        className="hover:bg-blue-700 text-white font-medium text-sm  px-4 py-2 rounded-lg bg-blue-600 disabled:bg-slate-400 disabled:text-slate-800   "
        >
         {isLimitReached ? "Limit Reached" : loading ? "Thinking... " : "Send"}
        </button>
      </form>
      </div>
    </>
  )
}

export default App
