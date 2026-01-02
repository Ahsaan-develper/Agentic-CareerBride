"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [msg, setMsg] = useState("");
  const [isErrorMsg, setisErrorMsg] = useState("");
  const router = useRouter();
  useEffect(() => {
    let user = localStorage.getItem("user");
    if (user) {
      router.push("/machinescedular");
    }
  }, []);
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError(true);
    } else {
      setError(false);
    }
    let res = await fetch("http://127.0.0.1:8000/user/login", {
      method: "Post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    let data = await res.json();
    if (res.ok) {
      let id = data.userId;
      localStorage.setItem("user", JSON.stringify({ id, email }));
      setisErrorMsg(false);
      setMsg(data.message);
      router.push("/machinescedular");
    } else {
      setisErrorMsg(true);
      setMsg(data.detail || "Login Issue !");
    }
  };
  return (
    <div className="min-h-screen animate-fadeIn flex justify-center items-center bg-[#456882] text-[#D2C1B6]">
      <div className="w-[90%] md:w-[70%] h-auto md:h-[80vh] bg-[#1B3C53] flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-2xl">
        {/* Left section */}
        <div className="w-full md:w-1/2 h-60 md:h-full flex justify-center items-center p-6">
          <img
            className="w-full h-full object-cover fade-in rounded-2xl md:m-6 m-3"
            src="https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L3Jhd3BpeGVsX29mZmljZV8yMl8zZF9yZW5kZXJfY2hhcmFjdGVyX29mX3dvbWFuX3dvcmtpbmdfZnJvbV9ob18yNTg4YWM1Zi0wNjJkLTQ3MTItYmViNS03N2QzY2U1OTM3NTBfMi5qcGc.jpg"
            alt="Login illustration"
          />
        </div>

        {/* Right section */}
        <div className="flex flex-col w-full md:w-1/2 items-center justify-center px-10 py-6">
          <h1 className="font-bold text-3xl mb-4 fade-downward">
            Login to account
          </h1>

          <form
            onSubmit={handleLogin}
            className="w-full fade-downward space-y-4 max-w-sm"
          >
            <input
              type="email"
              value={email}
              placeholder="Enter email here"
              className="w-full mt-2 px-4 py-2 bg-[#456882] border border-[#D2C1B6] rounded-lg focus:outline-none focus:ring-2 focus:border-[#D2C1B6]"
              onChange={(e) => setEmail(e.target.value)}
            />
            {error && !email && (
              <span className="text-sm text-red-500"> Please enter email</span>
            )}
            <input
              type="password"
              value={password}
              placeholder="Enter password here"
              className="w-full mt-2 px-4 py-2 bg-[#456882] border border-[#D2C1B6] rounded-lg focus:outline-none focus:ring-2 focus:border-[#D2C1B6]"
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && !password && (
              <span className="text-sm text-red-500">
                {" "}
                Please enter password
              </span>
            )}

            <button
              type="submit"
              className="min-w-full border-2 border-[#D2C1B6] text-2xl font-bold rounded-3xl mt-4 p-2 bg-[#234C6A] hover:bg-[#456882] transition-all duration-300"
            >
              Login
            </button>
            {
              msg &&(
                <p className={`ml-27 ${isErrorMsg ? "text-red-500 " : "text-green-500"}`}>{msg}</p>
              )
            }
          </form>

          <div className="fade-downward">
            <p className="text-[#D2C1B6] mb-4 mt-4">
              <Link className="text-[#D2C1B6] hover:underline mr-6" href="/auth/forget_password">
                Forget password
              </Link>
              Not have an account?{" "}
              <Link
                href="/auth/signup"
                className="text-[#D2C1B6] hover:underline"
              >
                SignUp
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
