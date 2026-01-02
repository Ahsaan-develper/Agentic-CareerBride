"use client";
import { useEffect, useState } from "react";

export default function AddJobPost() {
  const [formData, setFormData] = useState({
    userId: "",
    username:"",
    img:"",
    title: "",
    description: "",
    skills: "",
    experience: "",
    seats: "",
  });

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Load user ID from localStorage
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      const parsedUser = JSON.parse(user);
      setFormData((prev) => ({ ...prev, userId: parsedUser.id , username: parsedUser.username , img:parsedUser.img}));
    }
  }, []);

  // ✅ Handle image upload
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setImage(file);
  };

  // ✅ Handle text input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
console.log(formData);

  // ✅ Submit job post
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  setMessage("");

  try {
    const formDataToSend = new FormData();

    formDataToSend.append("userId", parseInt(formData.userId));
    formDataToSend.append("username",(formData.username));
    formDataToSend.append("userImage",formData.img);
    formDataToSend.append("seats", parseInt(formData.seats));
    formDataToSend.append("title", formData.title);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("skills", formData.skills);
    formDataToSend.append("experience", formData.experience);
    if (image) formDataToSend.append("img", image);

    

    const res = await fetch("http://127.0.0.1:8000/job/post", {
      method: "POST",
      body: formDataToSend,
    });

    const data = await res.json();
    setMessage(data.message);

    // ✅ Reset form after successful submit
    setFormData({
      ...formData, // keep userId
      title: "",
      description: "",
      skills: "",
      experience: "",
      seats: "",
    });
    setImage(null);
    document.getElementById("imageFile").value = "";

  } catch (error) {
    console.error("Error posting job:", error);
    setMessage("❌ Failed to post job. Try again.");
  } finally {
    setIsSubmitting(false);
  }
};



  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl">
      <h1 className="text-2xl font-bold mb-4 text-center text-gray-800">
        Post a New Job
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Job Title */}
        <InputField
          label="Job Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Frontend Developer"
        />

        {/* Job Description */}
        <TextareaField
          label="Job Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Write job responsibilities, qualifications, etc."
        />

        {/* Required Skills */}
        <InputField
          label="Required Skills"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="e.g., React, Node.js, PostgreSQL"
        />

        {/* Experience */}
        <SelectField
          label="Experience Required"
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          options={["Fresher", "1-2 years", "3-5 years", "5+ years"]}
        />

        {/* Seats */}
        <InputField
          label="Seats Available"
          name="seats"
          type="number"
          value={formData.seats}
          onChange={handleChange}
          placeholder="e.g., 5"
        />

        {/* Image Upload */}
        <div className="flex justify-center mt-3">
          <label
            htmlFor="imageFile"
            className="cursor-pointer bg-[#1B3C53] text-white px-4 py-2 rounded-xl hover:bg-[#2b5f75] transition"
          >
            📷 Upload Company Logo
          </label>
          <input
            type="file"
            id="imageFile"
            accept="image/*"
            onChange={handleImage}
            className="hidden"
          />
        </div>

        {image && (
          <div className="mt-3 flex justify-center">
            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              className="w-32 h-32 object-cover rounded-lg border"
            />
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full bg-[#1B3C53] text-white font-semibold py-2 rounded-lg transition ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : "hover:bg-[#456882]"
          }`}
        >
          {isSubmitting ? "Posting..." : "Post Job"}
        </button>
      </form>

      {message && (
        <p className="text-center mt-4 font-medium text-green-600">{message}</p>
      )}
    </div>
  );
}

// 🔹 Small reusable components
function InputField({ label, ...props }) {
  return (
    <div>
      <label className="block text-gray-700 font-medium">{label}</label>
      <input
        {...props}
        required
        className="w-full border rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-[#1B3C53]"
      />
    </div>
  );
}

function TextareaField({ label, ...props }) {
  return (
    <div>
      <label className="block text-gray-700 font-medium">{label}</label>
      <textarea
        {...props}
        rows={4}
        required
        className="w-full border rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-[#1B3C53]"
      />
    </div>
  );
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <div>
      <label className="block text-gray-700 font-medium">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        required
        className="w-full border rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-[#1B3C53]"
      >
        <option value="">Select Experience</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
