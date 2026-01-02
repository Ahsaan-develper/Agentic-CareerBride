from fastapi import APIRouter, Form, File, UploadFile, HTTPException
from typing import Optional
from models import PostCreate,Profile,PostId
import cloudinary
import cloudinary.uploader
from database import db

post_router = APIRouter(prefix="/post", tags=["Post"])


@post_router.post("/createPost")
async def create_post(
    content: str = Form(...),
    userId: int= Form(...),
    username : str = Form(...),
    img : str = Form(...),
    image: Optional[UploadFile] = File(None),
    video: Optional[UploadFile] = File(None),
):
    try:
        # ✅ Initialize URLs
        img_url = None
        video_url = None

        # ✅ Upload image if provided
        if image:
            result = cloudinary.uploader.upload(image.file)
            img_url = result.get("secure_url")

        # ✅ Upload video if provided
        if video:
            result = cloudinary.uploader.upload(video.file, resource_type="video")
            video_url = result.get("secure_url")

        # ✅ Create Pydantic model instance (for validation)
        post_data = PostCreate(
            content=content,
            imgUrl=img_url,
            videoUrl=video_url,
            userId=userId,
            username=username,
            img = img,
        )

        # ✅ Save to database
        new_post = await db.post.create(
            data={
                "content": post_data.content,
                "imageUrl": post_data.imgUrl,
                "videoUrl": post_data.videoUrl,
                "userId": post_data.userId,
                "username":post_data.username,
                "img":post_data.img
            }
        )

        return {"message": "✅ Post uploaded successfully!"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"❌ Error: {str(e)}")



# 🟢 GET ALL POSTS
@post_router.get("/getPosts")
async def get_posts():
    try:
        all_posts = await db.post.find_many(order={"createdAt": "desc"})
        return {"posts": all_posts}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    

@post_router.post("/getProfilePosts")
async def get_profile(profile: Profile):
    try:
        user_id = profile.user_id
        if not user_id:
            raise HTTPException(status_code=400, detail="❌ User ID not provided")

        # ✅ Find all posts created by this user
        user_data = await db.post.find_many(where={"userId": user_id})

        if not user_data:
            raise HTTPException(status_code=404, detail="❌ No posts found for this user")

        return {"profile": user_data}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"❌ Error: {str(e)}")
    


@post_router.delete("/deletePost")
async def delete_post(post: PostId):
    try:
        post_id = post.postId

        # ✅ Check if post exists
        existing_post = await db.post.find_unique(where={"id": post_id})
        if not existing_post:
            raise HTTPException(status_code=404, detail="❌ Post not found")

        # ✅ Delete post
        await db.post.delete(where={"id": post_id})

        return {"message": "✅ Post deleted successfully"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"❌ Error: {str(e)}")


