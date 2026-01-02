
"use client" // Add use client here if you haven't already
import { useState } from 'react'; 
import SideBar from "./sidebar";
import TextArea from "./textarea";

export default function Home() {
    
    // --- State Lifted from TextArea.js ---
    const [messages, setMessages] = useState([]); 
    const [conversationId, setConversationId] = useState(null);
    const [refreshTrigger , setRefreshTrigger]= useState(0);
    const [isSideBarOpen , setIsSideBarOpen ]= useState(false);     
    const loadConversation =(newMessages , newConversationId)=>{
        setMessages(newMessages);
        setConversationId(newConversationId);
    }
    
    // --- Function to be passed to TextArea.js ---
    // This function ensures TextArea can update the conversationId when a NEW chat starts
    const updateConversationId = (newConversationId) => {
        setConversationId(newConversationId);
        setRefreshTrigger(prev =>prev + 1);
    };

    return (
        <div className="flex h-screen bg-gray-100">
            
            {/* 1. Sidebar Container: Pass down the message setter and current ID */}
            <div className={` fixed  w-72 h-full  border-r border-gray-200 bg-white shadow-lg transition-transform duration-300 transform
                ${isSideBarOpen ? "translate-x-0" : "-translate-x-full"}
                md:relative md:translate-x-0 md:block
                `}>
                <SideBar 
                    // Pass the function to load a conversation history
                    onLoadConversation={loadConversation} 
                    refreshTrigger ={refreshTrigger}
                    closeSideBar={() => setIsSideBarOpen(false)}
                />
              
            </div>

            {/* 2. Main Chat Area Container: Pass down the state and the ID setter */}
            <div className="flex-1 flex flex-col">
                <TextArea 
                    // Pass the messages and ID down
                    messages={messages}
                    setMessages={setMessages}
                    conversationId={conversationId}
                    // Pass the function to update the ID (needed when a new chat starts)
                    updateConversationId={updateConversationId}
                    refreshTrigger={()=>setRefreshTrigger(prev => prev+1)}
                    toggleSideBar ={()=>setIsSideBarOpen(!isSideBarOpen)}
                />
            </div>
        </div>
    );
}