'use client';
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ShowPosts() {
  const [posts, setPosts] = useState([]);
  
  const [userData, setUserData] = useState(null);
  const [connections, setConnections] = useState([]); // accepted connections
  const [pendingRequests, setPendingRequests] = useState([]); // pending requests

  // Fetch logged-in user
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) setUserData(user);
  }, []);

  // Fetch all posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/post/getPosts");
        const data = await res.json();
        setPosts(data.posts);
      } catch (err) {
        console.error(err);
      } 
    };
    fetchPosts();
  }, []);
console.log(posts);

  // Fetch user's accepted connections & pending requests
  useEffect(() => {
    if (!userData) return;
    const user_id = userData.id;

    const fetchConnections = async () => {
      try {
        // Accepted connections
        const res1 = await fetch(`http://127.0.0.1:8000/network/getAccepted/${user_id}`);
        const data1 = await res1.json();
        setConnections(data1.acceptedIds || []);

        // Pending requests sent by user
        const res2 = await fetch(`http://127.0.0.1:8000/network/getSendRequest/${user_id}`);
        const data2 = await res2.json();
        const pendingIds = data2.pending?.map(r => r.receiver_id) || [];
        setPendingRequests(pendingIds);

      } catch (err) {
        console.error(err);
      }
    };

    fetchConnections();
  }, [userData]);

  // Send connection request
  const handleNetworkConnection = async (sender_id, receiver_id, username, img) => {
    try {
      const res = await fetch("http://127.0.0.1:8000/network/RequestSend", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ sender_id, receiver_id, username, img, status: "pending" })
      });
      if (res.ok) {
        setPendingRequests(prev => [...prev, receiver_id]);
      }
    } catch (err) {
      console.error(err);
    }
  };



  return (
    <div className="min-h-screen bg-[#FFFAF0] flex flex-col items-center py-8">
      {posts.map((post) => {
        if (!userData) return null;

        const isOwnPost = post.userId === userData.id;
        const isConnected = connections.includes(post.userId);
        const isPending = pendingRequests.includes(post.userId);

        return (
          <div key={post.id} className="w-[80%] max-w-2xl mt-8 bg-white shadow-lg rounded-lg p-4">
            <div className="flex mb-4 justify-between">
              <div className="flex items-center justify-center">
                <Link href={`/profile/otherprofiles/${post.userId}`}>
                  <img className="w-12 cursor-pointer h-12 mt-4 object-cover rounded-full" src={post.img} alt="UserImage" />
                </Link>
                <Link href={`/profile/otherprofiles/${post.userId}`}>
                  <h3 className="ml-4 mt-1 cursor-pointer text-[#1A3D64] font-semibold">{post.username}</h3>
                </Link>
              </div>

              {/* Connect button logic */}
              <div>
                {!isOwnPost && !isConnected && (
                  <button
                    onClick={() => !isPending && handleNetworkConnection(userData.id, post.userId, post.username, post.img)}
                    className={`text-sm text-[#1A3D64] cursor-pointer 
                      ${isPending ? "cursor-not-allowed bg-gray-300 text-gray-500" : "hover:bg-[#1A3D64] hover:text-white"}
                    `}
                    disabled={isPending}
                  >
                    {isPending ? "Pending" : "Connect"}
                  </button>
                )}
              </div>
            </div>

            <div className="text-gray-700 mb-2">{post.content}</div>

            {post.imageUrl && (
              <img
                src={post.imageUrl.replace(/\\/g, "/")}
                alt="Post Image"
                className="w-full h-auto mt-2 rounded-md mb-2"
              />
            )}

            {post.videoUrl && (
              <video controls className="w-full rounded-md mb-2">
                <source src={post.videoUrl.replace(/\\/g, "/")} type="video/mp4" />
              </video>
            )}

            {post.createdAt && (
              <div className="text-gray-400 text-sm mt-2">
                Posted on: {new Date(post.createdAt).toLocaleString()}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
