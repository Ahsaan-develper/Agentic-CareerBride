# File: ..services/conversation_service.py (FIXED)

from typing import List, Dict, Any
from datetime import datetime
from prisma import Prisma


class ConversationService:
    # 💡 The constructor now expects and stores the connected Prisma client
    def __init__(self, prisma_client: Prisma):
        self.prisma = prisma_client 
    
    # --- CRUD Operations ---

    async def get_messages_by_conversation(self, conversation_id: int) -> List[Dict[str, Any]]:
        """
        Fetches all previous messages for a given conversation ID, ordered by time.
        (Maps to: prisma.chatbotmessage.find_many)
        """
        # --- LIVE DB CALL ---
        messages = await self.prisma.chatbotmessage.find_many(
            where={'conversation_id': conversation_id},
            order={'createdAt': 'asc'}
        )
        return [msg.dict() for msg in messages]


    async def create_conversation(self, user_id: int, title: str) -> Dict[str, Any]:
        """
        Creates a new entry in the ChatBotConversation table.
        (Maps to: prisma.chatbotconversation.create)
        """
        # --- LIVE DB CALL ---
        new_convo = await self.prisma.chatbotconversation.create(
            data={
                'user_id': user_id,
                'title': title,
            }
        )
        return new_convo.dict()

    # 💡 FIX: This method is now correctly indented inside the class.
# ... inside save_message ...
    async def save_message(self, conversation_id: int, user_id: int, sender: str, content: str):
        """
        Saves a new message (user or agent) to the ChatBotMessage table.
        """
        # (This is the section that was causing the ForeignKeyViolationError before the fix)
        new_msg = await self.prisma.chatbotmessage.create(
            data={
                'conversation_id': conversation_id, 
                'user_id': user_id,                 
                'sender': sender,
                'content': content
            }
        )
        return new_msg.dict()
    