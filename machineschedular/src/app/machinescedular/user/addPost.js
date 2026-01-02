  "use client";
  import { useEffect, useState } from "react";

  export default function AddPost({ closeModal }) {
    const [image, setImage] = useState(null);
    const [video, setVideo] = useState(null);
    const [content, setContent] = useState('');
    const [id, setID] = useState('');
    const [msg, setMsg] = useState('');
    const [loading,setLoading]=useState(false);
    const [userData , setUserData]= useState("");
    const [res , setRes]= useState([]);

    useEffect(() => {
      const user = JSON.parse(localStorage.getItem('user'));
      if (user){
        setID(user.id);
        setUserData(user)
      } 
    }, [res]);

    const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setVideo(null);
        setImage(URL.createObjectURL(file));
      }
    };

    const handleVideoChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setImage(null);
        setVideo(URL.createObjectURL(file));
      }
    };

    const handlePost = async () => {
     
          setLoading(true);
      const formData = new FormData();
      formData.append("content", content);
      formData.append("userId", id);
      formData.append("username",userData.username);
      formData.append("img",userData.img)

      const imageFile = document.getElementById("imageInput").files[0];
      const videoFile = document.getElementById("videoInput").files[0];

      if (imageFile) formData.append("image", imageFile);
      if (videoFile) formData.append("video", videoFile);

      const res = await fetch("http://127.0.0.1:8000/post/createPost", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res){
          setMsg(data.message);
            setContent('');
      setImage(null);
      setVideo(null);
      }else{
        setMsg("Post not upload !!!")
      }
    
      // ✅ Close modal after successful post
      setLoading(false);
      setTimeout(() => {
        closeModal();
      }, 1000);

      const jobfisrt = await fetch("http://127.0.0.1:8000/post/getPosts");
      
      setRes(jobfisrt);
  
    };
 const isPostDisabled = !content && !image && !video;
   

    return (
      <div className="relative bg-white fade-downward  text-[#1B3C53]">
        <h2 className="text-2xl text-center font-bold mb-4">Create a post</h2>

        <textarea
          value={content}
          placeholder="What's on your mind?"
          className="w-full h-32 p-4 text-lg border-2 border-[#1B3C53] rounded-xl focus:outline-none"
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        {(image || video) && (
          <div className="relative mt-4 rounded-xl overflow-hidden border">
            {image && <img src={image} alt="Preview" className="w-full h-auto" />}
            {video && <video src={video} controls className="w-full h-auto"></video>}
          </div>
        )}

        <div className="flex justify-between items-center mt-4">
          <div className="flex gap-3">
            <label
              htmlFor="imageInput"
              className="cursor-pointer bg-[#1B3C53] text-white px-4 py-2 rounded-xl hover:bg-[#2b5f75] transition"
            >
              📷
            </label>
            <input
              type="file"
              id="imageInput"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />

            <label
              htmlFor="videoInput"
              className="cursor-pointer bg-[#1B3C53] text-white px-4 py-2 rounded-xl hover:bg-[#2b5f75] transition"
            >
              🎥
            </label>
            <input
              type="file"
              id="videoInput"
              accept="video/*"
              onChange={handleVideoChange}
              className="hidden"
            />
          </div>

         <button
          onClick={handlePost}
          disabled={isPostDisabled || loading}
          className={`px-6 py-2 rounded-xl transition ${
            isPostDisabled || loading
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-[#1B3C53] text-white hover:bg-[#2b5f75]"
          }`}
        >
          {loading ? "Posting..." : "Post"}
        </button>
        </div>

        {msg && <p className="text-center text-[#1B3C53] mt-3">{msg}</p>}
      </div>
    );
  }
