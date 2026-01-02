"use client"

import Link from "next/link";
import { useEffect, useState } from "react";

export default function OtherProfilesClient({ userId }) {
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getProfiledata = async () => {
            try {
                let res = await fetch("http://127.0.0.1:8000/user/getProfileInfo", {
                    method: "POST",
                    headers: { "content-type": "application/json" },
                    body: JSON.stringify({ user_id: userId })
                });
                let data = await res.json();
                if (res.ok) {
                    setProfileData(data.profile);
                }
            } catch (error) {
                console.error("Failed to fetch profile", error);
            } finally {
                setLoading(false);
            }
        };
        getProfiledata();
    }, [userId]);

    if (loading) return <div className="min-h-screen flex justify-center items-center font-bold text-[#1A3D64] animate-pulse">Loading Profile...</div>;

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center px-4">
            {/* Main Profile Card */}
            <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                
                {/* Visual Header / Cover Gradient */}
                <div className="h-44 bg-linear-to-br from-[#1A3D64] via-[#234C6A] to-[#1B3C53] relative">
                    {/* Floating Avatar */}
                    <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
                        <div className="p-1.5 bg-white rounded-full shadow-xl">
                            <img 
                                className="w-32 h-32 md:w-36 md:h-36 object-cover rounded-full border-4 border-gray-50 shadow-inner" 
                                src={profileData?.img || "https://via.placeholder.com/150"}  
                                alt="userPic"
                            />
                        </div>
                    </div>
                </div>

                {/* Profile Information Section */}
                <div className="pt-20 pb-10 px-8 flex flex-col items-center">
                    <h2 className="text-3xl font-black text-[#1A3D64] tracking-tight">
                        {profileData?.username || "Professional User"}
                    </h2>
                    
                    <div className="flex items-center gap-2 mt-2">
                        <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                        <p className="text-gray-500 font-semibold text-sm uppercase tracking-wider">
                            Active Professional
                        </p>
                    </div>

                    <p className="text-gray-600 mt-6 text-center leading-relaxed font-medium italic">
                        "{profileData?.desc || "Strategic thinker and highly skilled professional dedicated to global networking and career growth."}"
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-10 w-full flex flex-col gap-4">
                        <Link 
                            className="w-full transition-transform active:scale-95" 
                            href={`/machinescedular/messaging?chatting=${userId}`}
                        >
                            <div className="bg-[#1A3D64] text-white rounded-2xl flex items-center justify-center gap-3 w-full h-14 shadow-lg hover:bg-[#234C6A] hover:shadow-2xl transition-all duration-300">
                                <span className="font-bold text-lg">Send Message</span>
                                <div className="bg-white/20 p-1.5 rounded-full">
                                    <img 
                                        className="w-5 h-5 invert" 
                                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_u8bkK6j3_AQyAuoynuI2f1opZBlc4vKjCg&s" 
                                        alt="msgicon" 
                                    />
                                </div>
                            </div>
                        </Link>
                        
                       
                    </div>
                </div>
            </div>
        </div>
    );
}