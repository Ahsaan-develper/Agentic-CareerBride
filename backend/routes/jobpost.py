
from fastapi import APIRouter, Form, File, UploadFile, HTTPException,Query
from typing import Optional
import cloudinary
import cloudinary.uploader
from models import UserJobPost,DeleteJObPost,GetResume
from database import db

job_router = APIRouter(prefix="/job", tags=["JobPost"])

@job_router.post("/post")
async def create_job_post(
    userId: int = Form(...),
    username :str=Form(...),
    userImage: str=Form(...),
    title: str = Form(...),
    description: str = Form(...),
    skills: str = Form(...),
    experience: str = Form(...),
    seats: int = Form(...),
    img: Optional[UploadFile] = File(None)
):  
    try:
        img_url = None
        if img:
            upload_result = cloudinary.uploader.upload(img.file)
            img_url = upload_result.get("secure_url")

        new_job = await db.jobpost.create(
            data={
                "userId": userId,
                "Company":username,
                "userImage":userImage,
                "jobTitle": title,
                "desc": description,
                "skill": skills,
                "experience": experience,
                "seat": seats,
                "img": img_url,
            }
        )

        return {"message": "✅ Job posted successfully!", "job": new_job}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@job_router.get('/GetJobPosts')
async def GetJobPosts ():
    try:
        jobs = await   db.jobpost.find_many()  
        return {"jobPosts":jobs}
    except Exception as e:
        raise HTTPException( status_code=500,detail=str(e))

       
@job_router.get("/SearchJob")
async def GetJobTitle (title : str=Query(...) ):
    try:
        jobs = await db.jobpost.find_many(
            where={
                "jobTitle":{
                    "contains":title,
                    "mode": "insensitive",
                }
            }
        )
        return {"jobPosts": jobs}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@job_router.post("/saveResume")
async def SaveResume(
    Uploder_id : int=Form (...),
    Uploader_username : str=Form(...),
    Uploader_img :str=Form(...),
    resume : UploadFile=File(...),
    post_id : int = Form(...),
):
    try:
        if resume.content_type != "application/pdf":
            raise HTTPException(status_code=500, detail="Only pdf files are allowd")
        
        upload_result = cloudinary.uploader.upload(
        resume.file,
        resource_type="raw",
        use_filename=True,
        unique_filename=False,
        content_type="application/pdf"
        )



        resume_url = upload_result.get("secure_url")
        saved_resume = await db.resume.create(
            data={
               "Uploder_id": Uploder_id,
                "Uploader_username": Uploader_username,
                "Uploader_img" : Uploader_img,
                "resume_url" : resume_url,
                "post_id": post_id,
            }
        )
        return {"message": "Resume uploaded successfully!", "resume": saved_resume}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



@job_router.post("/check/resume")
async def getResume(body: GetResume):
    
    post_id = body.post_id
    resume_data = await db.resume.find_many(    
        where={"post_id" : post_id}
    )
    return {"resume_Data" : resume_data}



from fastapi.responses import StreamingResponse
import httpx

@job_router.get("/downloadResume/{resume_id}")
async def download_resume(resume_id: int):
    # Get the resume URL from DB
    resume = await db.resume.find_unique(where={"id": resume_id})
    url = resume.resume_url
    filename = f"{resume.Uploader_username}.pdf"

    async with httpx.AsyncClient() as client:
        r = await client.get(url)
        return StreamingResponse(
            r.aiter_bytes(),
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{filename}"'}
        )


@job_router.post("/getJobPosts")
async def GetJobPosts(userId : UserJobPost):
    try:
        # Fetch data with the newest items first
        user_Post_Data = await db.jobpost.find_many(
            where={"userId": userId.userId},
            order={
                "createdAt": "desc"  # 'desc' means Newest to Oldest
            }
        )
        
        if not user_Post_Data:
             # Using 404 is better than 500 for "Not Found"
            raise HTTPException(status_code=404, detail="No posts available")

        return {"jobPosts": user_Post_Data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    

@job_router.post("/deleteJobPost")
async def delete_post(post: DeleteJObPost):
    post_id = post.post_id
    existing_post = await db.jobpost.find_unique(where={"id": post_id})
    if not existing_post:
        raise HTTPException(status_code=404, detail="Post not found")
    await db.jobpost.delete(where={"id": post_id})
    return {"message": "Post deleted successfully"}


