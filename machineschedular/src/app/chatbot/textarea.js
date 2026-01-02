"use client"
import { useEffect, useRef, useState } from "react"

// 💡 Receive state and setters via props
export default function TextArea ({ messages=[], setMessages, conversationId, updateConversationId, refreshTrigger ,toggleSideBar}){ 
    

    
    // --- Configuration (Remains the same) ---
    const API_ENDPOINT = "http://127.0.0.1:8000/chat/agent"; 
    const defaultImage = "https://cdn-icons-png.freepik.com/512/3106/3106856.png";
    const hoverImage= "https://cdn-icons-png.flaticon.com/512/2343/2343641.png";
    const [user_id, setUser_id] = useState(""); // Still need local user_id state
    
    useEffect(()=>{
        let user_data =JSON.parse(localStorage.getItem("user"));
        setUser_id(user_data.id);
    },[])

    // --- State (Local state like isHover and input remains) ---
    const [isHover , setIsHover] = useState(false);
    const msgAutoRef = useRef(null); 
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false); 
    
 
 
    
    // --- Core Function: Send Prompt and Receive Data ---
    const handleSend = async () => {
       
        
        // 1. Prepare UI: Add user message, clear input, show loading
        setInput("");
        setIsLoading(true);

        // ... (IDs setup) ...

        setMessages((prev) => [
            ...prev, 
            { id: Date.now(), sender: "user", text: input }, // Use input before clearing
            { id: Date.now() + 1, sender: "ai", text: "AI is thinking..." } 
        ]);
        
        const userPrompt = input;
        
        try {
            // 2. Prepare Payload for FastAPI
            const payload = {
                prompt: userPrompt,
                user_id,
                conversation_id: conversationId 
            };
           
            
            // ... (API Call remains the same) ...

            const response = await fetch(API_ENDPOINT,{
                method:"Post",
                headers:{"content-type": "application/json"},
                body:JSON.stringify(payload)
            });
            const data = await response.json();

            // 4. Update UI based on API response
           
                // ... (Filter out thinking message) ...

                if (data.success) {
                    // ... (Agent response text) ...
                    setMessages((prev)=>{
                        const filtered = prev.filter(m=> m.id !== "thinking");
                        return [...filtered ,{id:Date.now(), sender : "ai" , text: data.response}]
                    })
                    // 💡 CRITICAL: Use the prop function to update the ID
                    if (data.conversation_id && data.conversation_id !== conversationId) {
                        updateConversationId(data.conversation_id); 
                       
                    }else{
                        refreshTrigger();
                    }
                } 
                // ... (Error handling) ...
            

        } catch (error) {
            // ... (Network error handling) ...
        } finally {
            setIsLoading(false);
        }
    };

    // ... (Auto-Scroll Effect remains the same) ...

    return (
        <div className="h-full flex flex-col justify-between">
            <button 
                onClick={toggleSideBar} 
                className="md:hidden p-2 mr-2 rounded-md hover:bg-gray-100"
            >
                {/* Simple Hamburger Icon */}
                <svg className="w-6 h-6 text-[#1A3D64]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
            {/* msg display area  */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                {/* Display a welcome message if the conversation is new */}
                 {messages.length === 0 && (
                    <div className="text-center text-gray-500 pt-10 ">
                        Start a new conversation with the AI Scheduler!
                    </div>
                )}

                {
                    messages.map((msg) => {
                        return <div key={msg.id}
                            className={`flex w-full ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                            <div className={`max-w-[70%] p-3 rounded-2xl shadow-sm text-sm md:text-base 
                                ${msg.sender === "user" ? "bg-[#1A3D64] text-white rounded-br-none" : "bg-white text-[#1A3D64] border border-gray-200 rounded-bl-none"}  `}>
                                {msg.text}
                            </div >
                        </div >
                    })
                }
                {/* Scroll reference point */}
                <div ref={msgAutoRef}></div> 
            </div>

            {/* text input area  */}
            <div className="w-full p-4 bg-white border-t border-gray-200">
                <div className={`flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 border ${isLoading ? 'border-red-500' : 'border-gray-300 focus-within:border-[#1A3D64]'} transition-all`}>
                    <textarea 
                        className="flex-1 bg-transparent outline-none text-[#1A3D64] resize-none placeholder-gray-500 h-10 py-2"
                        placeholder={isLoading ? "Please wait..." : "Ask anything..."}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => { // Allows Enter key to send message
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        disabled={isLoading}
                    >
                    </textarea>
                    <button
                        onClick={handleSend}
                        className={`p-2 rounded-full transition-all shadow-md ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#1A3D64] hover:bg-opacity-90'}`}
                        disabled={isLoading}
                    >
                        <img className="w-8 object-cover cursor-pointer h-8 rounded-full transition-all duration-500"
                            src={isHover ? hoverImage : defaultImage}
                            onMouseEnter={() => setIsHover(true)}
                            onMouseLeave={() => setIsHover(false)}
                            alt="Send"
                        />
                    </button>
                </div>
            </div>
        </div>
    )
}