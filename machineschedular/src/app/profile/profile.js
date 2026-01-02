"use client";
import { useEffect, useState } from "react";
import FetchUserPosts from "./userPosts";
import FetchJobPosts from "./fetchJobPosts";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("posts"); // default to "posts"

  // 🧩 Fetch user info
  const fetchUserData = async () => {
    try {
      const data = JSON.parse(localStorage.getItem("user"));
      const user_id = data?.id;

      const res = await fetch("http://127.0.0.1:8000/user/getProfileInfo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({user_id }),
      });

      const result = await res.json();
      setProfile(result.profile || {});
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  if (loading)
    return (
      <div className="text-center mt-10 text-gray-600 text-lg">
        Loading profile...
      </div>
    );

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-8">
      {/* 🧍 Profile Header Section */}
      {profile && (
        <div className="bg-[#456882] shadow-xl rounded-xl p-6 w-[90%] max-w-2xl mb-10 flex flex-col items-center text-center">
          <img
            src={profile.img || "/default-avatar.png"}
            alt="Profile"
            className="w-28 h-28 rounded-full  shadow-md object-cover border-4 border-[#FFFAF0]"
          />
          <h2 className="text-2xl font-bold mt-4 text-white">
            {profile.username || "Unnamed User"}
          </h2>
          <p className="text-white text-sm mt-1">
            {profile.email || "No email available"}
          </p>
          <p className="text-white font-semibold mt-2">
            {profile.desc || "Software Engineer | AI Engineer"}
          </p>
        </div>
      )}

      {/* 📝 Tabs for Posts / Job Posts */}
      <div className="flex gap-6 mb-6">
        <button
          className={`p-2 md:text-2xl sm:text-sm rounded-2xl border-2 ${
            activeTab === "posts"
              ? "bg-[#456882] text-white border-[#456882]"
              : "bg-white text-[#456882] border-[#456882]"
          } hover:bg-[#456882] hover:text-white duration-500`}
          onClick={() => setActiveTab("posts")}
        >
          Your Posts
        </button>
        <button
          className={`p-2 md:text-2xl sm:text-sm rounded-2xl border-2 ${
            activeTab === "jobs"
              ? "bg-[#456882] text-white border-[#456882]"
              : "bg-white text-[#456882] border-[#456882]"
          } hover:bg-[#456882] hover:text-white duration-500`}
          onClick={() => setActiveTab("jobs")}
        >
          Your Job Posts
        </button>
      </div>

      {/* Render corresponding component */}
      <div className="w-[90%] max-w-4xl">
        {activeTab === "posts" && <FetchUserPosts />}
        {activeTab === "jobs" && <FetchJobPosts />}
      </div>
    </div>
  );
}
