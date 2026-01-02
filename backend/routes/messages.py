from fastapi import APIRouter, WebSocket, Depends , HTTPException
from database import db
from .websocket_manager import manager
from models import SideBarHistory,ChatMessages

messaging_router = APIRouter(prefix="/message",tags=["message"])


@messaging_router.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: int):
    await manager.connect(user_id, websocket)

    try:
        while True:
            data = await websocket.receive_json()
            sender = int(data["senderId"])
            receiver = int(data["receiverId"])
            text = data["text"]

            # find or create conversation
            conv = await db.conversation.find_first(
                where={
                    "OR": [
                        {"user1Id": sender, "user2Id": receiver},
                        {"user1Id": receiver, "user2Id": sender}
                    ]
                }
            )
            if not conv:
                conv = await db.conversation.create(
                    data={
                        "user1Id": sender,
                        "user2Id": receiver
                    }
                )

            # save message
            msg = await db.message.create(
                data={
                    "conversationId": conv.id,
                    "senderId": sender,
                    "receiverId": receiver,
                    "text": text
                }
            )

            # send to receiver
            await manager.send_personal(receiver, {
                "text": text,
                "senderId": sender,
                "receiverId": receiver
            })

            # send confirmation to sender
            await manager.send_personal(sender, {
                "text": text,
                "senderId": sender,
                "receiverId": receiver
            })

    except Exception as e:
        print("WebSocket error:", e)
        manager.disconnect(user_id, websocket)




@messaging_router.post("/sideBar/history")
async def getSideBarHistory(payload: SideBarHistory):
    user_id = payload.user_id  # assuming your model has user_id field
    if not user_id:
        raise HTTPException(status_code=404, detail="No id passed")
    
    # Find all conversations where the user is involved
    user_sidebar_history = await db.conversation.find_many(
        where={
            "OR": [
                {"user1Id": user_id},
                {"user2Id": user_id}
            ]
        }
    )

    if not user_sidebar_history:
        return {"other_chat_users_profiles": []}

    # Get other user IDs
    other_chat_ids = [
        c.user2Id if c.user1Id == user_id else c.user1Id
        for c in user_sidebar_history
    ]

    # Fetch their profiles
    other_chat_users_profiles = await db.user.find_many(
        where={"id": {"in": other_chat_ids}}
    )
    
    return {"other_chat_users_profiles": other_chat_users_profiles}


    

@messaging_router.post("/getChatMessages")
async def GetMessageHistory (chat_data : ChatMessages):
    try :
        if not chat_data:
            raise HTTPException(status_code=500 , detail="No id have ")
    

        sent_by_me = await db.message.find_many(
            where={
                "senderId" :chat_data.sender_id,
                "receiverId" : chat_data.reciever_id,
            }
        )

        sent_by_other = await db.message.find_many(
            where={
                "senderId": chat_data.reciever_id,
                "receiverId" : chat_data.sender_id,
            }
        )
        all_meesgaes = sent_by_me + sent_by_other
        all_meesgaes.sort(key=lambda msg:msg.createdAt)
        return {"history":all_meesgaes}
    except Exception as e :
        print(e)
        raise HTTPException (status_code=500 , detail=str(e))


