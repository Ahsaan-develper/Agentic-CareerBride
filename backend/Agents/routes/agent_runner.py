# File: Agents/routes/agent_runner.py (FINAL CORRECTED VERSION)

from fastapi import APIRouter, HTTPException
# Note: datetime is not used in this file but kept for completeness
from models import SideBarHistory, chatBotMsgs 
from agents import Runner, set_tracing_disabled

# Local Imports
from database import db 
from ..my_agents.agent import AI_MAchine_Schedular
from ..validation.agent_data_validate import Agent_Request 
from ..services.conversation_service import ConversationService 

# --- INITIALIZATION ---
set_tracing_disabled(True)
agent_router = APIRouter(tags=["AI Agent Chat"])
conversation_service = ConversationService(db) 
# --- END Setup ---

def _format_history_for_agent(messages: list) -> str:
    """Formats a list of database messages into a single string for the agent's context."""
    # Ensure this handles the structure returned by Prisma/Service (which are dicts)
    history = [f"{msg['sender'].capitalize()}: {msg['content']}" for msg in messages]
    return "\n".join(history)


@agent_router.post("/chat/agent")
async def run_ai_chat_agent(request: Agent_Request):
    current_conversation_id = request.conversation_id
    user_id_int = int(request.user_id) 
    # --- ADD THIS CHECK ---
    if current_conversation_id:
        # Check if this conversation actually exists in the DB
        exists = await db.chatbotconversation.find_unique(where={'id': current_conversation_id})
        if not exists:
            current_conversation_id = None # Reset so a new one is created
    # --- END CHECK ---

    if not current_conversation_id:
        new_convo = await conversation_service.create_conversation(
            user_id=user_id_int, 
            title=f"Chat: {request.prompt[:25]}..." 
        )
        current_conversation_id = int(new_convo['id'])
        
    await conversation_service.save_message(
        conversation_id=current_conversation_id, 
# ...
        user_id=user_id_int,
        sender='user',
        content=request.prompt
    )

    # 3. PREPARE INPUT 
    messages = await conversation_service.get_messages_by_conversation(current_conversation_id)
    history_text = _format_history_for_agent(messages)
    agent_input = f"{history_text}" 

    try:
        # 4. RUN AGENT
        result = await Runner.run(AI_MAchine_Schedular, input=agent_input)
        agent_response = result.final_output
        
        # 5. SAVE AGENT MESSAGE (Use 'agent' sender)
        await conversation_service.save_message(
            conversation_id=current_conversation_id,
            user_id=user_id_int,
            sender='agent', # Corrected sender
            content=agent_response
        )

        # 6. RETURN RESPONSE
        return {
            "success": True,
            "response": agent_response,
            "conversation_id": current_conversation_id,
            "agent_name": AI_MAchine_Schedular.name
        }
        
    except Exception as e:
        # Log the full error
        print(f"Agent Execution Failed. Error: {e}")
        # The user message is saved, but the agent failed to run or save its response.
        raise HTTPException(status_code=500, detail=f"Agent Execution Failed. Error: {str(e)}")
    
    
@agent_router.post("/sideBar/chat")
async def sideBarHistory (data : SideBarHistory):
    if not data.user_id:
        raise HTTPException(status_code=404 , detail="Id not found here")
    
    chat_history = await db.chatbotconversation.find_many(
        where={"user_id" : data.user_id},
        order={"createdAt": "desc"},
    )
    return {"chatsideBarHistory":chat_history }


@agent_router.post("/chat/messages")
async def chatMessages (data : chatBotMsgs):
    if not data.conversation_id :
        raise HTTPException(status_code=400 , detail="The id is missing")
    
    chat_Messages = await db.chatbotmessage.find_many(
        where={"conversation_id": data.conversation_id},
    )
    return {"ChatMessages" : chat_Messages}