"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation"; // for reading query params
import { connectWebSocket, sendWSMessage, closeWS } from "@/app/utils/socketio";

export default function Message() {
  const searchParams = useSearchParams();
  const userId = searchParams.get("chatting"); // extract userId from url
  const [myUserId, setMyUserId] = useState(null);
  const [chatList, setChatList] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [conversationId, setConversationId] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");

  // Get current logged-in user
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) setMyUserId(user.id);
  }, []);

  
  
  // Load chat sidebar
  useEffect(() => {
    if (!myUserId) return;
    const loadChatList = async () => {
      const res = await fetch("http://127.0.0.1:8000/message/sideBar/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: myUserId }),
      });
      const data = await res.json();
      if (res.ok) setChatList(data.other_chat_users_profiles || []);
    };
    loadChatList();
  }, [myUserId, userId]);

  // Open chat when userId is in URL or clicked from sidebar
useEffect(() => {
  if (!myUserId || !userId) return;

  const loadUserProfile = async () => {
    const res = await fetch("http://127.0.0.1:8000/user/getProfileInfo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: Number(userId) }) // ✅ correct key
    });
    const data = await res.json();
    if (res.ok && data.profile) {
      return data.profile; // just return
    }
    return null;
  };

  const setupChat = async () => {
    const existingChat = chatList.find((c) => c.id === Number(userId));

    if (existingChat) {
      setActiveChat(existingChat);
      setConversationId(existingChat.conversationId || null);
      fetchMessages(existingChat.id);
    } else {
      // 🔥 NEW CHAT → fetch profile
      const userProfile = await loadUserProfile();
      if (userProfile) {
        setActiveChat(userProfile); // ✅ use setActiveChat
        setConversationId(null);
        setMsgs([]);
      }
    }
  };

  setupChat();
}, [userId, myUserId, chatList]);




  // Fetch messages for active chat
  const fetchMessages = async (receiverId) => {
    const res = await fetch("http://127.0.0.1:8000/message/getChatMessages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sender_id: myUserId, reciever_id: receiverId }),
    });
    const data = await res.json();
    if (res.ok && data.history && data.history.length > 0) {
      const formatted = data.history.map((m) => ({
        text: m.text,
        sender: m.senderId === myUserId ? "me" : "other",
      }));
      setMsgs(formatted);
    } else {
      setMsgs([]);
    }
  };



  // WebSocket connection
useEffect(() => {
  if (!myUserId) return;

  // close old WS before connecting
  closeWS();

 connectWebSocket(myUserId, (msg) => {
  // If conversation is new, store ID
  if (!conversationId && msg.conversationId) {
    setConversationId(msg.conversationId);
  }

  // Add message to UI
  if (activeChat && msg.senderId === activeChat.id) {
    setMsgs((prev) => [...prev, { text: msg.text, sender: "other" }]);
  }

  // Update sidebar last message + conversationId
  setChatList(prev =>
    prev.map(user =>
      user.id === msg.senderId
        ? { ...user, conversationId: msg.conversationId, lastMessage: msg.text }
        : user
    )
  );
});


  return () => closeWS();
}, [myUserId]);



  // Send message
  const handleSend = () => {
    if (!input.trim() || !activeChat) return;

    // Send via WebSocket
    sendWSMessage(myUserId, activeChat.id, input, conversationId);
    setMsgs((prev) => [...prev, { text: input, sender: "me" }]);
    setInput("");
  };
  

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-4 px-2">
      <div className="w-full max-w-6xl h-[85vh] bg-white shadow-2xl mt-2 rounded-2xl flex flex-col md:flex-row overflow-hidden">
        {/* ---------------- LEFT SIDEBAR ---------------- */}
        <div className="w-full md:w-1/3 border-r border-gray-200 bg-white flex flex-col">
          <div className="p-4 border-b border-gray-200 flex items-center gap-3 text-[#1D546C]">
            <img
              className="h-8 w-8"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-9Q0HbIRaLfEaEfsc-VrhnNMrAxvFddth6Q&s"
              alt="ChatIcon"
            />
            <h3 className="text-xl font-semibold">Messaging</h3>
          </div>

          <div className="p-3">
            <div className="flex gap-2 items-center bg-gray-100 overflow-hidden rounded-2xl px-3 py-2">
              <img
                className="w-5 h-5 opacity-70"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxBcuTBMgT4EnT02IvwN-L1ZV0GseX1sw3Wg&s"
                alt="Search Icon"
              />
              <input
                className="w-full outline-none bg-transparent text-[#1D546C] text-sm"
                type="text"
                placeholder="Search chats"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto mt-3 px-2">
            {chatList.map((user) => (
              <div
                key={user.id}
                onClick={() => {
                  setActiveChat(user);
                  setConversationId(user.conversationId || null);
                  fetchMessages(user.id);
                }}
                className={`flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 cursor-pointer ${
                  activeChat?.id === user.id ? "bg-gray-200" : ""
                }`}
              >
                <img className="w-12 h-12 rounded-full" src={user.img} alt="User" />
                <div>
                  <h4 className="font-semibold text-[#1D546C]">{user.username}</h4>
                  <p className="text-gray-500 text-sm">
                    {user.lastMessage || "No messages yet"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- RIGHT CHAT WINDOW ---------------- */}
        <div className="w-full md:w-2/3 bg-gray-200 flex flex-col justify-between">
          <div className="w-full bg-white flex items-center gap-3 px-4 py-3 border-b border-gray-200">
            {activeChat ? (
              <>
                <img
                  className="w-12 h-12 rounded-full"
                  src={activeChat.img || "https://via.placeholder.com/150"}
                  alt="Chat User"
                />
                <div>
                  <h4 className="text-[#1D546C] font-semibold">
                    {activeChat.username || "New Chat"}
                  </h4>
                  <p className="text-gray-500 text-sm">Active now</p>
                </div>
              </>
            ) : (
              <h4 className="text-[#1D546C] font-semibold">Select a user to chat</h4>
            )}
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
            {msgs.map((msg, idx) =>
              msg.sender === "me" ? (
                <div key={idx} className="flex justify-end">
                  <div className="max-w-xs bg-[#1D546C] text-white rounded-2xl p-3">{msg.text}</div>
                </div>
              ) : (
                <div key={idx} className="max-w-md bg-white text-[#1D546C] rounded-2xl p-3 shadow">
                  {msg.text}
                </div>
              )
            )}
          </div>

          <div className="flex items-center gap-2 px-4 py-3 border-t border-gray-200">
            <input
              className="flex-1 bg-white rounded-2xl p-3 outline-none text-[#1D546C]"
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              className="bg-[#1D546C] text-white px-5 py-2 rounded-2xl cursor-pointer hover:bg-[#174457] transition"
              onClick={handleSend}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
