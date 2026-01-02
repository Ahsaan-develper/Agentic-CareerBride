
"use client"
import { useState , useEffect } from "react";

// 💡 Receive onLoadConversation function as a prop
export default function SideBar ({ onLoadConversation , refreshTrigger, closeSideBar}){ 
    const [titles , setTitles]= useState([]);
  
    const [user_id, setUser_id] = useState("");
     useEffect(()=>{
        let  user_data =JSON.parse(localStorage.getItem("user"));
        setUser_id(user_data.id);
    },[])


    useEffect(()=>{
      if (!user_id || user_id==="")return;
        const fetchSideBarChat = async ()=>{
            let res = await fetch("http://127.0.0.1:8000/sideBar/chat",{
                method:"Post",
                headers:{"content-type": "application/json"},
                body:JSON.stringify({user_id:Number(user_id )}) // Ensure user_id is integer
            });
            let data = await res.json();
            if ( res.ok){
                 const chatHistory = data.chatsideBarHistory ;
                 if (Array.isArray(chatHistory)){
                    setTitles(chatHistory);
                 }else{
                    console.log("User data is ampty here !");
                 }
            } 
        }
        fetchSideBarChat();
    },[user_id,refreshTrigger])




    // 💡 Fetch Messages for a specific Conversation ID
    const hanldeChatFetch = async (conversation_id)=>{ // 💡 Receive conversation_id
        let res = await fetch("http://127.0.0.1:8000/chat/messages",{
            method:"Post",
            headers: {"content-type":"application/json"},
            // 💡 FIX 1: Send the conversation_id, not user_id
            body:JSON.stringify({conversation_id: conversation_id})
        });
        let data = await res.json();
       
        
        if (res.ok && data.ChatMessages) {
            // Convert backend message format to frontend format (if necessary)
            const formattedMessages = data.ChatMessages.map(msg => ({
                id: msg.id,
                sender: msg.sender,
                text: msg.content // Assuming 'content' holds the message text
            }));
            
          
            onLoadConversation(formattedMessages, conversation_id);
            
        } else {
            console.error("Failed to fetch messages for conversation:", conversation_id, data);
        }
    }


    return (
        <div className={`w-full h-full  flex flex-col text-center`}>
            {/* ... (sidebar header) ... */}
            <div className="p-4 shadow-sm bg-gray-100 border-b border-gray-300">
                <h2 className="font-bold text-[#1A3D64] text-2xl">History</h2>
                <button onClick={()=>closeSideBar(false)} className="md:hidden absolute right-3 top-0 text-gray-500 text-2xl">×</button>
            </div>
            {/* chat history list */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 ">
                {
                    titles.map((chat) => {
                        return (
                            <div key={chat.id}>
                                <button 
                                    // 💡 FIX 2: Pass the specific chat ID
                                    onClick={() => hanldeChatFetch(chat.id)} 
                                    className="w-full text-left text-[#1A3D64] hover:bg-white hover:shadow-md transition-all duration-200 p-3 rounded-xl border border-transparent hover:border-gray-200 text-sm font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                                    {chat.title}
                                </button>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}