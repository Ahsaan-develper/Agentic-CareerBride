"use client";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  const handleForgot = async (e) => {
    e.preventDefault();
    if (!email) {
      setIsError(true);
      setMsg("Please enter your email");
      return;
    }
    setIsError(false);

    const res = await fetch("http://127.0.0.1:8000/user/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (res.ok) {
      setMsg("Reset password email sent! Check your inbox.");
      setIsError(false);
    } else {
      setMsg(data.detail || "Something went wrong");
      setIsError(true);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#456882] text-[#D2C1B6]">
      <form onSubmit={handleForgot} className="bg-[#1B3C53] p-8 rounded-2xl shadow-lg space-y-4">
        <h1 className="text-2xl font-bold">Forgot Password</h1>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-[#456882] border border-[#D2C1B6]"
        />
        <button type="submit" className="w-full p-2 bg-[#234C6A] hover:bg-[#456882] rounded-lg">
          Send Reset Email
        </button>
        {msg && <p className={isError ? "text-red-500" : "text-green-500"}>{msg}</p>}
      </form>
    </div>
  );
}
