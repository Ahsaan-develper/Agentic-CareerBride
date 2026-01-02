'use client'
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SignUpPage() {
  const [username,setUsername]= useState('');
  const [email,setEmail]= useState('');
  const [password,setPassword]= useState('');
  const [confirmPassword,setConfirmPassword]= useState('');
  const [error,setError]= useState(false);
  const [passwordError,setPasswordError]= useState(false);
  const [msg,setMsg]= useState("");
  const [isErrorMsg ,setisErrorMsg ]= useState("");
  const router = useRouter();
  useEffect(()=>{
    let user = localStorage.getItem('user');
    if (user){
      router.push('/machinescedular')
    }
  },[])

  // eamil verify function

  const sendVerificationEmail =async(email , token)=>{
      let res = await fetch("http://127.0.0.1:8000/user/send-verification",{
        method:"Post",
        headers:{"content-type" : "application/json"},
        body:JSON.stringify({email,token})
      })
  }

  const handleSignup= async(e)=>{
    e.preventDefault();
    if (!username || ! password || !email || !confirmPassword){
      setError(true);
    }else{
      setError(false);
    }
    if (password != confirmPassword){
      setPasswordError(true);
    }else{
      setPasswordError(false);
    }
   const response = await fetch("http://127.0.0.1:8000/user/signup", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username, email, password }),
});
let data = await response.json();
if (response.ok) {
  let id = data.userId;
  setisErrorMsg(false);
  setMsg("Verification email sent! Check your inbox.");
  await sendVerificationEmail(email,data.token)
  router.push("/auth/verify");
} else {
  setisErrorMsg(true)
  setMsg(data.detail|| "Sign up failed ");
  const error = await response.text();
  console.error("Signup failed:", error);
}
  }

  
  return (
    <div className="min-h-screen animate-fadeIn flex justify-center items-center bg-[#456882] text-[#D2C1B6]">
      <div className="w-[90%] md:w-[70%] h-auto md:h-[80vh] bg-[#1B3C53] flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-2xl">
        
        {/* Left section */}
        <div className="w-full md:w-1/2 h-60 md:h-full  ">
        <img className= "w-full rounded-2xl  fade-in h-[94%] m-4  object-cover" src="https://img.freepik.com/premium-vector/woman-with-laptop-showing_126609-931.jpg?semt=ais_hybrid&w=740&q=80"/> 
        </div>

        {/* Right section */}
        <div className="flex fade-downward flex-col w-full md:w-1/2 p-10 items-center justify-center">
          <h1 className="fade-downward font-bold text-3xl mb-4">Create an account</h1>
{/* images  */}
 <div className="flex justify-center fade-downward items-center gap-6 mb-2 mt-2">
  <div className="p-2 rounded-3xl bg-[#1f1f1f] hover:bg-[#234C6A] transition-all duration-300 cursor-pointer shadow-lg">
    <img
      className="w-10 h-10 object-contain"
      src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
      alt="Google"
    />
  </div>
 

  <div className="p-2 rounded-3xl bg-[#1f1f1f] hover:bg-[#234C6A]   transition-all duration-300 cursor-pointer shadow-lg">
    <img
      className="w-10 h-10 object-contain"
      src="https://cdn-icons-png.flaticon.com/512/124/124010.png"
      alt="Facebook"
    />
  </div>
</div>
          

          <form onSubmit={handleSignup} className="w-full fade-downward space-y-4 max-w-sm">
            <input
              type="text"
              value={username}
              placeholder="Enter username here"
              className="w-full mt-2 px-4 py-2 bg-[#456882] border border-[#D2C1B6] rounded-lg focus:outline-none focus:ring-2 focus:border-[#D2C1B6]"
              onChange={(e)=>setUsername(e.target.value)}
            />
            {
              error && !username && <span className="text-sm text-red-500">Please enter username</span>
            }
            
            <input
              type="email"
              value={email}
              placeholder="Enter email here"
              required
              className="w-full mt-2 px-4 py-2 bg-[#456882] border border-[#D2C1B6] rounded-lg focus:outline-none focus:ring-2 focus:border-[#D2C1B6]"
              onChange={(e)=>setEmail(e.target.value)}
            />
             {
              error && !email && <span className="text-sm text-red-500">Please enter email</span>
            }
            <input
              type="password"
              value={password}
              placeholder="Enter password here"
              className="w-full mt-2 px-4 py-2 bg-[#456882] border border-[#D2C1B6] rounded-lg focus:outline-none focus:ring-2 focus:border-[#D2C1B6]"
              onChange={(e)=>setPassword(e.target.value)}
            />  
             {
              error && !password && <span className="text-sm text-red-500">Please enter password</span>
            }
            <input
              type="password"
              value={confirmPassword}
              placeholder="Confirm password here"
              className="w-full mt-2 px-4 py-2 bg-[#456882] border border-[#D2C1B6] rounded-lg focus:outline-none focus:ring-2 focus:border-[#D2C1B6]"
              onChange={(e)=>setConfirmPassword(e.target.value)}
            />
             {
              passwordError  && <span className="text-sm text-red-500"> Password and confirmPassword not match</span>
            }
            <button type="submit" className="min-w-full border-2 border-[#D2C1B6]text-2xl font-bold rounded-3xl mt-4 p-2 bg-[#234C6A] hover:bg-[#456882]  transition-all duration-300">
              Sign Up
            </button>
            {
              msg &&(
                <p className={`ml-27 ${isErrorMsg ? "text-red-500" : "text-green-500"}  `}>{msg}</p>
              )
            }
          </form>
      <div className="fade-downward">
        <p className="text-[#D2C1B6] mb-4 mt-4">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-[#D2C1B6] hover:underline">
              Login
            </Link>
          </p>
      </div>


        </div>
      </div>
    </div>
  );
}
