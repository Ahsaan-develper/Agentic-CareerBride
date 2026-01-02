"use client";
import { useEffect, useState } from "react";

export default function FetchUserPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🧩 Fetch user posts
  const fetchPosts = async () => {
    try {
      const data = JSON.parse(localStorage.getItem("user"));
      const user_id = data?.id;

      const res = await fetch("http://127.0.0.1:8000/post/getProfilePosts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id}),
      });

      const result = await res.json();
      if (res.ok){
        const userPosts = [...result.profile].reverse();
        setPosts(userPosts || []);
      }
      
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch("http://127.0.0.1:8000/post/deletePost", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId: id }),
      });
      await res.json();
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading)
    return <p className="text-gray-600 mt-10">Loading posts...</p>;

  return (
    <div className="flex flex-col items-center w-full py-4">
      {posts.length === 0 ? (
        <p className="text-gray-500">No posts yet.</p>
      ) : (
        posts.map((post) => (
          <div
            key={post.id}
            className="w-[80%] max-w-2xl mt-6 bg-white shadow-lg rounded-lg p-4 border border-gray-100 relative"
          >
            {/* Delete button */}
            <button
              onClick={() => handleDelete(post.id)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700"
              title="Delete Post"
            >
              🗑️
            </button>

            <div className="text-gray-800 mb-2">{post.content}</div>

            {post.imageUrl && (
              <img
                src={post.imageUrl.replace(/\\/g, "/")}
                alt="Post Image"
                className="w-full h-auto mt-2 rounded-md mb-2"
              />
            )}

            {post.videoUrl && (
              <video controls className="w-full rounded-md mb-2">
                <source
                  src={post.videoUrl.replace(/\\/g, "/")}
                  type="video/mp4"
                />
              </video>
            )}

            {post.createdAt && (
              <div className="text-gray-400 text-sm mt-2">
                Posted on: {new Date(post.createdAt).toLocaleString()}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
