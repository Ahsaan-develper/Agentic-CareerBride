"use client";
import { useEffect, useState } from "react";
import AddJobPost from "./addJobPost";
import { useRouter } from "next/navigation";

export default function JobSearchBar() {
  const [search, setSearch] = useState("");
  const [post, setPost] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [resumeFile, setResumeFile] = useState({});
  const [userData, setUserData] = useState(null);
  const [showAddPostPage, setShowAddPostPage] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserData(user);
    }
  }, []);

  useEffect(() => {
    const GetPostJobData = async () => {
      const response = await fetch("http://127.0.0.1:8000/job/GetJobPosts", {
        method: "GET",
        headers: { "content-type": "application/json" },
      });
      const result = await response.json();
      if (response.ok) {
        const reverse_data = [...result.jobPosts].reverse();
        setPost(reverse_data);
        setAllPosts(reverse_data);
      }
    };
    GetPostJobData();
  }, []);

  const handleSearch = async () => {
    if (!search.trim()) {
      setPost(allPosts);
      return;
    }
    const res = await fetch(
      `http://127.0.0.1:8000/job/SearchJob?title=${encodeURIComponent(search)}`,
      {
        method: "GET",
        headers: { "content-type": "application/json" },
      }
    );
    const data = await res.json();
    if (res.ok) setPost(data.jobPosts);
  };

  function timeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    if (seconds < 60) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hrs ago`;
    if (days === 1) return "Yesterday";
    return `${days} days ago`;
  }

  const uploadResume = async (post_id) => {
    const file = resumeFile[post_id];
    if (!file) {
      alert("Please select a PDF file");
      return;
    }

    const formData = new FormData();
    formData.append("Uploder_id", userData.id);
    formData.append("Uploader_username", userData.username);
    formData.append("Uploader_img", userData.img);
    formData.append("resume", file);
    formData.append("post_id", post_id);

    const res = await fetch("http://127.0.0.1:8000/job/saveResume", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (res.ok) {
      alert("Resume uploaded successfully");
    } else {
      alert(data.detail);
    }
  };

  if (showAddPostPage) {
    return <AddJobPost onClose={() => setShowAddPostPage(false)} />;
  }

  return (
    <div className="flex flex-col items-center mt-10 px-4 sm:px-6 bg-gray-50 min-h-screen pb-20">
      {/* Search Bar Container */}
      <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 justify-center w-full max-w-3xl mb-10 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <input
          type="text"
          placeholder="Search Job Title, Skills, or Company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          className="flex-1 h-12 px-5 rounded-xl border border-gray-200 text-[#1A3D64] focus:outline-none focus:ring-2 focus:ring-[#1A3D64] transition-all"
        />
        <button
          className="bg-[#1A3D64] text-white font-bold px-8 py-3 rounded-xl hover:bg-[#12304d] transform active:scale-95 transition-all duration-200 shadow-md"
          onClick={handleSearch}
        >
          Search
        </button>
        <button
          className="border-2 border-[#1A3D64] text-[#1A3D64] font-bold px-6 py-3 rounded-xl hover:bg-[#1A3D64] hover:text-white transform active:scale-95 transition-all duration-200 shadow-sm"
          onClick={() => setShowAddPostPage(true)}
        >
          Post a Job
        </button>
      </div>

      {/* Job Posts Feed */}
      <div className="flex flex-col items-center gap-8 w-full max-w-3xl">
        {post.length > 0 ? (
          post.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 w-full p-6 sm:p-8 border border-gray-100 overflow-hidden"
            >
              {/* Header: Company Profile */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={item.userImage || "/default-user.png"}
                  alt="company logo"
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-gray-50 shadow-sm"
                />
                <div>
                  <h3 className="text-[#1A3D64] font-bold text-xl leading-tight">
                    {item.Company}
                  </h3>
                  <p className="text-gray-400 text-sm font-medium">
                    Posted {timeAgo(item.createdAt)}
                  </p>
                </div>
              </div>

              {/* Content: Job Title & Description */}
              <div className="space-y-3 mb-6">
                <h2 className="text-2xl font-black text-gray-800 tracking-tight">
                  {item.jobTitle}
                </h2>
                <p className="text-gray-600 text-base leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* NEW: Conditional Media Display (Image/Video) */}
              {item.img && (
                <div className="mb-6 rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
                  {item.img.match(/\.(mp4|webm|ogg)$/i) ? (
                    <video controls className="w-full max-h-[450px] object-contain">
                      <source src={item.img} />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img
                      src={item.img}
                      alt="Job post attachment"
                      className="w-full max-h-[500px] object-cover hover:scale-[1.01] transition-transform duration-700 cursor-pointer"
                    />
                  )}
                </div>
              )}

              {/* Tags/Attributes */}
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-4 py-1.5 rounded-full bg-blue-50 text-[#1A3D64] text-sm font-bold border border-blue-100">
                  🛠 {item.skill}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-green-50 text-green-700 text-sm font-bold border border-green-100">
                  💼 {item.experience}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-orange-50 text-orange-700 text-sm font-bold border border-orange-100">
                  👥 {item.seat} Seats
                </span>
              </div>

              {/* Action Area: Resume Upload */}
              <div className="pt-6 border-t border-gray-50 flex flex-col sm:flex-row items-center gap-4 justify-between">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <input
                    id={`file-${item.id}`}
                    type="file"
                    accept="application/pdf"
                    onChange={(e) =>
                      setResumeFile({
                        ...resumeFile,
                        [item.id]: e.target.files[0],
                      })
                    }
                    className="hidden"
                  />
                  <label
                    htmlFor={`file-${item.id}`}
                    className="cursor-pointer bg-gray-100 text-gray-700 px-5 py-2.5 rounded-xl hover:bg-gray-200 transition font-bold text-sm"
                  >
                    📎 {resumeFile[item.id] ? "Change PDF" : "Attach Resume"}
                  </label>
                  {resumeFile[item.id] && (
                    <span className="text-xs font-bold text-green-600 animate-pulse truncate max-w-[120px]">
                      {resumeFile[item.id].name}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => uploadResume(item.id)}
                  className="w-full sm:w-auto cursor-pointer   bg-[#1A3D64] text-white px-8 py-2.5 rounded-xl font-bold hover:shadow-lg hover:bg-[#12304d] transition-all transform active:scale-95"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center mt-20">
            <p className="text-gray-400 text-xl font-medium">No job posts found matching your search.</p>
          </div>
        )}

        {/* Floating AI Chatbot Button */}
        <button
          onClick={() => router.push("/chatbot")}
          className="fixed bottom-10 right-10 group flex flex-col items-center justify-center"
        >
          <div className="relative w-20 h-20 bg-[#1A3D64] rounded-full border-4 border-white shadow-2xl flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 cursor-pointer">
            <img 
              src="https://www.shutterstock.com/image-vector/chat-bot-icon-design-robot-600nw-2476207303.jpg" 
              className="w-full h-full object-cover"
              alt="bot"
            />
          </div>
          <span className="mt-2 opacity-0  group-hover:opacity-100 bg-[#1A3D64] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter transition-all duration-300 shadow-sm">
            AI Assistant
          </span>
        </button>
      </div>
    </div>
  );
}