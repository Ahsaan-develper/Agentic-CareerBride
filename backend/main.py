from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import db, connect_db, disconnect_db
from routes.user import router
from routes.post import post_router
from routes.jobpost import job_router
from routes.networking import router_network
from fastapi.staticfiles import StaticFiles
from prisma import Prisma
from routes.messages import messaging_router as chat_router
from Agents.routes.agent_runner import agent_router





app = FastAPI()
db= Prisma()

origins = [
    "http://localhost:3000",
     "http://localhost:3001",
    "http://127.0.0.1:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins="*",          # frontend URLs allowed
    allow_credentials=True,
    allow_methods=["*"],            # allow all methods (GET, POST, etc.)
    allow_headers=["*"],            # allow all headers
)

@app.on_event("startup")
async def startup():
    await connect_db()

@app.on_event("shutdown")
async def shutdown():
    await disconnect_db()
# ✅ Add all possible origins you might use
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# ✅ include your routes
app.include_router(router)
app.include_router(post_router)
app.include_router(job_router)
app.include_router(router_network)
app.include_router(chat_router)
app.include_router(agent_router)


    

