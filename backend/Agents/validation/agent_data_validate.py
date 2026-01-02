from pydantic import BaseModel
from typing import Optional

class Agent_Request(BaseModel):
    prompt : str
    user_id : int
    conversation_id : Optional[int] = None