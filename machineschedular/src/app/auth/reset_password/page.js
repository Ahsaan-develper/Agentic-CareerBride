"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function ResetPasswordPage() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      setIsError(true);
      setMsg("Please fill all fields");
      return;
    }
    if (password !== confirmPassword) {
      setIsError(true);
      setMsg("Passwords do not match");
      return;
    }

    const res = await fetch("http://127.0.0.1:8000/user/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    const data = await res.json();
    if (res.ok) {
      setIsError(false);
      setMsg("Password reset successfully! Redirecting to login...");
      setTimeout(() => router.push("/auth/login"), 2000);
    } else {
      setIsError(true);
      setMsg(data.detail || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#456882] text-[#D2C1B6]">
      <form onSubmit={handleReset} className="bg-[#1B3C53] p-8 rounded-2xl shadow-lg space-y-4">
        <h1 className="text-2xl font-bold">Reset Password</h1>
        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-[#456882] border border-[#D2C1B6]"
        />
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-[#456882] border border-[#D2C1B6]"
        />
        <button type="submit" className="w-full p-2 bg-[#234C6A] hover:bg-[#456882] rounded-lg">
          Reset Password
        </button>
        {msg && <p className={isError ? "text-red-500" : "text-green-500"}>{msg}</p>}
      </form>
    </div>
  );
}
