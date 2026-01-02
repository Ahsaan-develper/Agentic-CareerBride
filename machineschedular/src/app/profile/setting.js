"use client";
import { useState, useEffect } from "react";

export default function Settings() {
  const [user, setUser] = useState({
    username: "",
    email: "",
    img: null,
    desc: ""
  });
  const [preview, setPreview] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    if (data) {
      setUser({
        username: data.username || "",
        email: data.email || "",
        img: data.img || null,
        desc: data.desc || ""
      });
      setPreview(data.img || null);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUser((prev) => ({ ...prev, img: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdate = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      if (user.username) formData.append("username", user.username);
      if (user.email) formData.append("email", user.email);
      if (user.desc) formData.append("desc", user.desc);
      if (user.img instanceof File) formData.append("img", user.img);

      const res = await fetch(
        `http://127.0.0.1:8000/user/updateUser/${JSON.parse(localStorage.getItem("user")).id}`,
        {
          method: "PATCH",
          body: formData
        }
      );

      const data = await res.json();
      if (res.ok) {
        setMsg("✅ Profile updated successfully!");
        localStorage.setItem("user", JSON.stringify(data.user));
      } else {
        setMsg(`❌ ${data.detail || "Update failed"}`);
      }
    } catch (err) {
      console.error(err);
      setMsg("❌ Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-[#456882] w-full max-w-xl p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Account Settings
        </h2>

        {/* Profile Pic */}
        <div className="flex flex-col items-center mb-4">
          <img
            src={preview || "/default-avatar.png"}
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover border-4 border-gray-200 mb-2"
          />
          <label className="cursor-pointer text-sm text-white hover:underline">
            Change Profile Picture
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Username */}
        <div className="mb-4">
          <label className="block text-white mb-1">Username</label>
          <input
            type="text"
            name="username"
            value={user.username}
            onChange={handleChange}
            className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-white mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-white mb-1">Description</label>
          <textarea
            name="desc"
            value={user.desc}
            onChange={handleChange}
            rows={3}
            className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          ></textarea>
        </div>

        {/* Submit */}
        <button
          onClick={handleUpdate}
          disabled={loading}
          className={`w-full py-2 rounded-xl text-[#1B3C53]  font-semibold transition ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-white hover:bg-[#D2C1B6]"
          }`}
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>

        {/* Message */}
        {msg && <p className="text-center mt-3 text-white">{msg}</p>}
      </div>
    </div>
  );
}
