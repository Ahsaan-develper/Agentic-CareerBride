from pydantic import EmailStr , BaseModel
from typing import Optional
class Signup (BaseModel):
    username : str
    email    : EmailStr
    password : str
    img      : Optional[str]=None
    desc     : Optional[str]=None

class Login (BaseModel):
    email:EmailStr
    password : str

class PostCreate (BaseModel):
    content : str 
    imgUrl : Optional[str]= None
    videoUrl : Optional[str]= None
    userId : int
    username: str
    img : str


class Profile(BaseModel):
    user_id: int

class PostId(BaseModel):
    postId: int


class JobPostSchema(BaseModel):
    userId: int
    title: str
    desc: str
    skill: str
    experience: str
    seat: int
    img: Optional[str] = None

class JobSearch (BaseModel):
    title : str

class UserJobPost(BaseModel):
    userId: int

class DeleteJObPost (BaseModel):
    post_id : int
    
class NetworkSend(BaseModel):
    sender_id: int
    receiver_id: int
    username : str 
    img : Optional[str]=None
    status: str
    
class GetAllNetworks(BaseModel):
    user_id : int

class SearchNetwork(BaseModel):
    user_id : int
    username : str

class DeleteConnection (BaseModel):
    user_id :int 
    other_user_id: int

class Receiver_id (BaseModel):
    user_id : int

class GetResume (BaseModel):
    post_id : int

class SideBarHistory(BaseModel):
    user_id : int

class ChatMessages (BaseModel):
    sender_id : int 
    reciever_id : int

class EmailRequest(BaseModel):
    email: str
    token: str

class Email_Change_Password(BaseModel):
    email: str

class ResetPasswordSchema(BaseModel):
    token: str
    password: str


class SideBarHistory (BaseModel):
    user_id :int


class chatBotMsgs (BaseModel):
    conversation_id : int