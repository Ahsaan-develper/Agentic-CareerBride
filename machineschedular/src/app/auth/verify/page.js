"use client"

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function VerifyPage (){
    const router = useRouter();
    const params = useSearchParams();
    const token = params.get("token");
    const [msg ,setMsg]= useState("");
    useEffect(()=>{
      const verifyToken = async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/user/verify?token=${token}`);
    const data = await res.json();
    if (res.ok) {
      setMsg("Email verified! Redirecting...");
      setTimeout(() => router.push("/machinescedular"), 1500);
    } else {
      setMsg(data.detail || "Verification failed.");
    }
  } catch (error) {
    console.error(error);
    setMsg("Network error. Try again later.");
  }
};
verifyToken();
    },[])
    return(
        <div className="flex h-screen justify-center items-center text-xl">
      {msg}
    </div>
    );
}