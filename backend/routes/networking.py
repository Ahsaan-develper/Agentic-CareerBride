from fastapi import HTTPException, APIRouter
from database import db
from models import NetworkSend,Receiver_id,GetAllNetworks,DeleteConnection, SearchNetwork

router_network = APIRouter(prefix="/network", tags=["networking"])

@router_network.post("/RequestSend")
async def send_request(req: NetworkSend):
    try:
        existing_connection = await db.networking.find_many(
            where={
                "sender_id":req.sender_id,
                "receiver_id": req.receiver_id
            }
        )
        
        if existing_connection :
            raise HTTPException(status_code=400 , detail="Request already exist")


        new_request = await db.networking.create(
            data={
                "sender_id": req.sender_id,
                "receiver_id": req.receiver_id,
                "username" : req.username,
                "img": req.img,
                "status": "pending"
            }
        )
        print(new_request)
        return {"message": "Connection request sent!", "request": new_request}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    

@router_network.post("/receive/request")
async def recieve_request (req : Receiver_id):
    req_send = await db.networking.find_many(
        where={
            "receiver_id": req.user_id,
            "status":"pending",
        }
    )
    if req_send:
        return {"userRequest":req_send}
    
    raise HTTPException (status_code=400 , detail="Id not found")



@router_network.post("/accept/{req_id}")
async def accept_request (req_id : int):
    try:
        updated =   await db.networking.update(
            where={
                "id" : req_id
            },
            data={
                "status": "accepted"
            }
        )
        return {"message":"Request accepted ", "request": updated}
    except Exception as e:
        raise HTTPException(status_code=500 , detail=str(e))


@router_network.delete("/cancel/{req_id}")
async def cancel_request(req_id : int):
    try:
        deleted = await db.networking.delete(
            where={"id" : req_id}
        )
        return {"message":"request cancel"}
    except Exception as e :
        raise HTTPException(status_code=500 , detail=str(e))



@router_network.get("/getEveryUserProfile/{user_id}")
async def GetEveryUserProfile(user_id: int):
    try:
        # Get accepted connections
        accepted = await db.networking.find_many(
            where={
                "status": "accepted",
                "OR": [
                    {"sender_id": user_id},
                    {"receiver_id": user_id}
                ]
            }
        )


        # Build connected ID list
        connected_ids = set()
        for row in accepted:
            if row.sender_id != user_id:
                connected_ids.add(row.sender_id)
            if row.receiver_id != user_id:
                connected_ids.add(row.receiver_id)


        # Exclude current user + connected
        userProfile = await db.user.find_many(
            where={
                "id": {
                    "not_in": [user_id, *connected_ids]
                }
            }
        )

        return {"ProfileInfo": userProfile}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



@router_network.get("/getSendRequest/{sender_id}")
async def get_sent_req (sender_id : int):
    try:
        pending = await db.networking.find_many(
            where={
                "sender_id" : sender_id,
                "status": "pending"
            }
        )
        return {"pending": pending}
    except Exception as e :
        raise HTTPException(status_code=500, detail=str(e))



@router_network.get("/getAccepted/{user_id}")
async def get_accepted_connections(user_id: int):
    try:
        # Get all rows where status is "accept" and user is either sender or receiver
        accepted = await db.networking.find_many(
            where={
                "status": "accept",
                "OR": [
                    {"sender_id": user_id},
                    {"receiver_id": user_id}
                ]
            }
        )

        # Build a list of connected user IDs
        accepted_ids = []
        for row in accepted:
            if row.sender_id != user_id:
                accepted_ids.append(row.sender_id)
            if row.receiver_id != user_id:
                accepted_ids.append(row.receiver_id)

        return {"acceptedIds": accepted_ids}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router_network.post("/get/All/connections")
async def getAllConnections (user : GetAllNetworks):
    if not user :
        raise HTTPException(status_code=5404 , detail="Id not send")
    
    allConnections = await db.networking.find_many(
        where={
            "AND":[
                {
                     "OR":[
              {  "sender_id" :user.user_id},
               {  "receiver_id" :user.user_id},
          ],
                },
                {"status":"accepted"}
            ]
         
        }
    )
    connected_user_ids = []
    for c in allConnections:
        if c.sender_id == user.user_id:
            connected_user_ids.append(c.receiver_id)
        else:
            connected_user_ids.append(c.sender_id)


    connected_user_ids= list(set(connected_user_ids))

    DetailofAllConnections =  await db.user.find_many(
        where={
            "id": {
                "in":connected_user_ids,
            }
        }
    )
    return {"detailsOfConnections":DetailofAllConnections}

@router_network.delete("/Delete/Network")
async def deleteConnection (user : DeleteConnection):
    print(user)
    if not user :
        raise HTTPException(status_code=404 , detail="There is no id ")
    
    connection = await db.networking.find_first(
        where={
            "OR":[
                {"sender_id": user.user_id, "receiver_id": user.other_user_id },
                {"receiver_id": user.user_id  ,"sender_id":user.other_user_id },
            ]
        }
    )
    if not connection:
        raise HTTPException(status_code=404 , detail="There is no connection")
    
    await db.networking.delete(
        where={
            "id":connection.id,
        }
    )
    return {"messgae":"Deleted"}


#  network search here through usernme 
@router_network.post("/search/network")
async def searchNetwork(user : SearchNetwork):
    if not user.username :
        raise HTTPException (status_code=404 , detail="Username is not given")
    
    user_data = await db.user.find_many(
        where={
            "username": {"contains": user.username , "mode": "insensitive"},
        }
    )
    if not user_data:
        return {"message": "No users found", "results": []}

    results =[]
    for u in user_data:
        if u.id== user.user_id: 
            continue

    
        connection = await db.networking.find_first(
                where={
                    "OR": [
                        {"sender_id": user.user_id, "receiver_id": u.id},
                        {"sender_id": u.id, "receiver_id": user.user_id},
                    ]
                }
            )

        results.append({
                "id": u.id,
                "username": u.username,
                "img": u.img,
                "is_connected": bool(connection)
            })
        return {"results": results}

