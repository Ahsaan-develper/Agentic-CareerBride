# routes/user.py
from fastapi import APIRouter,HTTPException,UploadFile, Form, File
from database import db
from models import Signup,Login,Profile, EmailRequest,Email_Change_Password,ResetPasswordSchema
from mailer.email import send_Email
import cloudinary 
import cloudinary.uploader
from typing import Optional
import secrets
import bcrypt


router = APIRouter(prefix="/user", tags=["User"])

@router.post('/signup')
async def signup(user: Signup):
    existing_user = await db.user.find_unique(
        where={"email": user.email}
    )
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already exists")

    # hash password (convert bytes → str)
    hashed_password = bcrypt.hashpw(
        user.password.encode('utf-8'),
        bcrypt.gensalt()
    ).decode('utf-8')

    token = secrets.token_hex(16)
    new_user = await db.user.create(
        data={
            "username": user.username,
            "email": user.email,
            "password": hashed_password,
            "isVerified": False,
            "verifyToken":token,
        }
    )

    return {"message": "User created successfully", "userId": new_user.id, "token": token}



#  email verify 
@router.post("/send-verification")
async def send_Verification (data : EmailRequest):
    link = f"http://localhost:3000/auth/verify?token={data.token}"
    content =  f"Click here to verify your account:\n{link}"
    await send_Email (data.email,"Verify your account", content)
    return{"message": "Email sent"}


# verify email 
@router.get("/verify")
async def verify_user (token: str):
    user = await db.user.find_first(
        where={
            "verifyToken":token,
        }
    )

    if not user :
        raise HTTPException (status_code=400 , detail="Invalid token")
    
    await db.user.update(
        where={"id": user.id},
        data={
            "isVerified" : True,
            "verifyToken" : None,
        }
    )
    return{"message" : "Verified !"}


# login api is here 
@router.post('/login')
async def login(user : Login):

    
    existing_user = await db.user.find_unique(
        where={"email": user.email}
    )
    

    if not existing_user:
        raise HTTPException(status_code=500 , detail="email is incorrct")
    

    if not bcrypt.checkpw(user.password.encode('utf-8'), existing_user.password.encode('utf-8')):
        raise HTTPException(status_code=404, detail="Password is incorrect")
    

    if not existing_user.isVerified:
        raise HTTPException(status_code=403, detail="Email is not verified. Please verify your email first.")
    
    
    return{'message': "User login successsfully ","userId": existing_user.id}


# for get passwordapi is here 



# Request forgot password email
@router.post("/forgot-password")
async def forgot_password(data: Email_Change_Password):
    user = await db.user.find_unique(where={"email":data.email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # generate token
    token = secrets.token_urlsafe(32)
    
    # save token in user record (optional: add 'resetToken' field in DB)
    await db.user.update(
        where={"id": user.id},
        data={"resetToken": token}  
    )
    
    link = f"http://localhost:3000/auth/reset_password?token={token}"
    content = f"Click this link to reset your password:\n{link}"
    
    await send_Email(data.email, "Reset your password", content)
    return {"message": "Reset password email sent"}



# rset password here 
@router.post("/reset-password")
async def reset_password(data:ResetPasswordSchema ):
    # find user by token
    user = await db.user.find_first(where={"resetToken": data.token})
    if not user:
        raise HTTPException(status_code=404, detail="Invalid or expired token")
    
    hashed_password = bcrypt.hashpw(data.password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    
    # update password and remove resetToken
    await db.user.update(
        where={"id": user.id},
        data={"password": hashed_password, "resetToken": None}
    )

    return {"message": "Password reset successfully!"}



@router.post("/getProfileInfo")
async def get_profile(profile: Profile):
    try:
        user_id = profile.user_id
        if not user_id:
            raise HTTPException(status_code=400, detail="❌ User ID not provided")

        # ✅ Find the user by ID
        user_data = await db.user.find_unique(where={"id": user_id})

        if not user_data:
            raise HTTPException(status_code=404, detail="❌ User not found")
         
        return {"profile": user_data}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"❌ Error: {str(e)}")




@router.patch("/updateUser/{user_id}")
async def update_user(
    user_id: int,
    username: Optional[str] = Form(None),
    email: Optional[str] = Form(None),
    desc: Optional[str] = Form(None),
    img: Optional[UploadFile] = File(None)
):
    try:
        existing_user = await db.user.find_unique(where={"id": user_id})
        if not existing_user:
            raise HTTPException(status_code=404, detail="User not found")

        update_data = {}
        if username: update_data["username"] = username
        if email: update_data["email"] = email
        if desc: update_data["desc"] = desc
        if img:
            # Upload image to cloudinary and get URL
            result = cloudinary.uploader.upload(img.file)
            update_data["img"] = result.get("secure_url")

        updated_user = await db.user.update(where={"id": user_id}, data=update_data)
        return {"message": "User updated successfully", "user": updated_user}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


