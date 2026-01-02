"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function FetchJobPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  

  const fetchPosts = async () => {
    try {
      const data = JSON.parse(localStorage.getItem("user"));
      const id = data?.id;

      const res = await fetch("http://127.0.0.1:8000/job/getJobPosts", {
        method: "POST", // must match backend
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: id }),
      });

      const result = await res.json();
      if (res.ok){
setPosts(result.jobPosts || []);
      } 
      console.log("posts here ",posts);
      
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
// fetch all pposts 

  useEffect(() => {
    fetchPosts();
  }, []);

  
  const handleDelete = async (post_id) => {
    
    try {
    let res =  await fetch("http://127.0.0.1:8000/job/deleteJobPost", {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({  post_id }),
      });
      let data = await res.json();
      if (res.ok){
          setPosts((prevPosts) => prevPosts.filter((post) => post.id !== post_id));
      }
    } catch (err) {
      console.error(err);
    }
  };



  

  if (loading)
    return <p className="text-gray-600 mt-10">Loading job posts...</p>;

  return (
    <div className="flex flex-col items-center w-full py-4">
      {posts.length === 0 ? (
        <p className="text-gray-500">No job posts yet.</p>
      ) : (
        posts.map((post) => (
          <div
            key={post.id}
            className="w-[90%] max-w-3xl mt-6 bg-white shadow-lg rounded-lg p-6 border border-gray-100 relative"
          >
            {/* Delete button */}
            <button
              onClick={() => handleDelete(post.id)}
              className="absolute top-4 cursor-pointer right-4 text-red-500 hover:text-red-700"
              title="Delete Post"
            >
              🗑️
            </button>

            {/* Job Info */}
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              {post.jobTitle}
            </h2>
            <p className="text-gray-700 mb-2">{post.desc}</p>
            <p className="text-gray-600 mb-1">
              <span className="font-semibold">Skills:</span> {post.skill}
            </p>
            <p className="text-gray-600 mb-1">
              <span className="font-semibold">Experience:</span> {post.experience}
            </p>
            <p className="text-gray-600 mb-2">
              <span className="font-semibold">Seats:</span> {post.seat}
            </p>

            {/* Optional image */}
            {post.img && (
              <img
                src={post.img.replace(/\\/g, "/")}
                alt="Job Post Image"
                className="w-full h-auto mt-2 rounded-md"
              />
            )}

            {/* Created At */}
            <div className="text-gray-400 text-sm mt-3 flex justify-between">
             <p> Posted on: {post.createdAt ? new Date(post.createdAt).toLocaleString() : "N/A"}  </p>
             {/* to check resume  */}
             <button onClick={()=>router.push(`/profile/checkresume/${post.id}`)} 
              className="text-[#1A3D64] rounded-2xl border-2 cursor-pointer font-semibold p-3 border-[#1A3D64] hover:bg-[#1A3D64] hover:text-white duration-700">
              Check Resume</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
