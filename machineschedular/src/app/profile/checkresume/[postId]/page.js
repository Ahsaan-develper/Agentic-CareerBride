"use client";

import { useEffect, useState, use } from "react";

export default function ResumeDownload({ params }) {
  const { postId } = use(params); // Required in Next.js 15+
  const [resumeData, setResumeData] = useState([]);

  useEffect(() => {
    async function fetchResumes() {
      const res = await fetch("http://127.0.0.1:8000/job/check/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ post_id: Number(postId) }),
      });

      const data = await res.json();

      if (res.ok) {
        setResumeData(data.resume_Data);
      }
    }

    fetchResumes();
  }, [postId]);

  return (
    <div className="min-h-screen flex justify-center bg-gray-100 py-10 px-4">
      <div className="bg-white shadow-xl rounded-3xl w-full max-w-4xl p-8 border border-gray-200">
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-[#1A3D64] text-center mb-6">
          Resumes for Post ID {postId}
        </h2>

        {/* Resume List */}
        {resumeData.length === 0 ? (
          <div className="w-full text-center py-12 bg-gray-50 rounded-xl text-gray-500 font-medium">
            No resumes uploaded yet.
          </div>
        ) : (
          <div className="space-y-5">
            {resumeData.map((item) => (
              <div
                key={item.id}
                className="bg-gray-50 border border-gray-200 shadow-sm rounded-xl p-5 hover:shadow-md transition"
              >
                <p className="text-lg font-semibold text-gray-900">
                  {item.Uploader_username}
                </p>

                <div className="mt-3 flex justify-between items-center">
                  <p className="text-gray-500 text-sm">
                    Uploaded:{" "}
                    {item.created_at
                      ? new Date(item.created_at).toLocaleString()
                      : "N/A"}
                  </p>

                  {/* ✅ Use backend endpoint for forced PDF download */}
                  <a
                    href={`http://127.0.0.1:8000/job/downloadResume/${item.id}`}
                    target="_blank"
                    className="bg-[#1A3D64] text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-[#163452] transition"
                  >
                    Download Resume
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
