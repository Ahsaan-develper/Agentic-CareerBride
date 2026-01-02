'use client'
import { useRouter, useSearchParams } from "next/navigation"
import Profile from "./profile";
import Settings from "./setting";
import { useEffect } from "react";

export default function ProfilePage(){
    const router = useRouter();
    const params = useSearchParams();
    const page = params.get("page"); // ✅ correct param

    useEffect(() => {
        let user = localStorage.getItem('user');
        if (!user){
            router.push("/auth/login")
        }
    }, []);

    return (
        <div>
            {page === "setting" ? <Settings /> : <Profile />}
        </div>
    )
}
