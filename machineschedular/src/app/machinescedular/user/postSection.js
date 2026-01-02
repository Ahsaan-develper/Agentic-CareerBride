"use client";
import { useEffect, useState } from "react";
import ShowPosts from "./showPosts";
import AddPost from "./addPost";
import { useRouter } from "next/navigation";

export default function PostSection() {
  const [showAddPost, setShowAddPost] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [user, setUser] = useState(""); // store object
  const router = useRouter();

  useEffect(() => {
    const data = localStorage.getItem("user");
    if (data) {
      setUser(JSON.parse(data)); // parse string to object
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/auth/login");
  };
  const gotoProfile = () => {
    router.push("/profile?page=profile");
  };
  const gotoSetting = () => {
    router.push("/profile?page=setting");
  };

  return (
    <div className="relative min-h-screen bg-[#FFFAF0] p-6 flex">
      {/* ===== Side Menu ===== */}
      <div
        className={`fixed z-30 md:static  move-left top-20 left-0    md:h-auto w-64 md:w-1/4 bg-[#234C6A] shadow-lg p-5 rounded-r-2xl transition-transform duration-300 
        ${showMenu ? "translate-x-0" : "-translate-x-full md:translate-x-0"} md:mr-6
        ${showAddPost ? "hidden md:hidden" : "block"}
        `}
      >
        {/* Profile Info */}
        <div className="flex flex-col items-center mt-8 md:mt-0">
          <img
            src={user?.img}
            alt="Profile"
            className="w-20 h-20 rounded-full mb-3 border"
          />
          <h2 className="text-lg font-semibold text-white">
            {user?.username || "John Doe"}
          </h2>
          <p className="text-white text-sm mb-4">{user?.desc || "Software Engineer"}</p>
        </div>

        <hr className="my-4" />

        {/* Menu Options */}
        <ul className="space-y-3 text-[#b6b7d2]">
          <li>
            <button
              onClick={gotoProfile}
              className="w-full text-left hover:bg-white hover:text-[#1B3C53] p-2 rounded cursor-pointer outline-none"
            >
              👤 Profile
            </button>
          </li>

          <li>
            <button
              onClick={gotoSetting}
              className="w-full text-left hover:bg-white hover:text-[#1B3C53] p-2 rounded cursor-pointer outline-none"
            >
              ⚙️ Setting
            </button>
          </li>

          <li>
            <button
              onClick={handleLogout}
              className="w-full text-left hover:bg-white hover:text-[#1B3C53] p-2 rounded cursor-pointer outline-none"
            >
              🚪 Logout
            </button>
          </li>
        </ul>
      </div>

      {/* ===== Main Content ===== */}
      <div className="flex-1 md:ml-4">
        {/* Toggle Sidebar on ☰ Click */}
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="fixed md:hidden size-12 top-43 left-4 text-2xl text-gray-700 z-50 bg-white p-2 rounded-full shadow-md"
        >
          ☰
        </button>

        {/* Start Post Input Box */}
        <div
          onClick={() => setShowAddPost(true)}
          className="bg-[#456882] fade-in border w-[90%] md:w-[78%] mx-auto border-gray-200 text-center shadow-md rounded-2xl p-4 mb-6 cursor-pointer hover:shadow-lg transition text-white"
        >
          Let's Post ...
        </div>

        {/* Show all posts */}
        <ShowPosts />

        {/* Add Post Modal Overlay */}
        {showAddPost && (
          <div className="fixed inset-0 bg-[#fff9f0] bg-opacity-40 flex items-center justify-center">
            <div className="relative bg-white rounded-2xl shadow-2xl w-[90%] max-w-lg p-6">
              <button
                onClick={() => setShowAddPost(false)}
                className="absolute top-3 right-4 z-1 text-gray-500 text-xl hover:text-black"
              >
                ✖
              </button>
              <AddPost closeModal={() => setShowAddPost(false)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
