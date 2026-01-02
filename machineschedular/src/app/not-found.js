"use client"

import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      
      {/* Dynamic Background Accents */}
      <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[#1A3D64]/5 rounded-full blur-[150px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-200/20 rounded-full blur-[130px]"></div>

      <div className="relative z-10 text-center">
        {/* The "Ghost" Number */}
        <h1 className="text-[12rem] md:text-[20rem] font-black leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#1A3D64]/20 to-transparent select-none tracking-tighter">
          404
        </h1>

        {/* Content Overlay */}
        <div className="max-w-md mx-auto -mt-10 md:-mt-20">
          <h2 className="text-3xl md:text-5xl font-black text-[#1A3D64] mb-4">
            Lost in Space?
          </h2>
          <p className="text-gray-500 text-lg font-medium leading-relaxed mb-10">
            The page you are looking for has vanished into the digital void. 
            Let's get you back to familiar territory.
          </p>

          {/* Single Stylish Return Button */}
          <button
            onClick={() => router.back()}
            className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-300 bg-[#1A3D64] rounded-2xl hover:bg-[#234C6A] hover:shadow-[0_20px_50px_rgba(26,61,100,0.3)] active:scale-95"
          >
            <span className="mr-3 transition-transform duration-300 group-hover:-translate-x-2">
              ←
            </span>
            Return Back
          </button>
        </div>
      </div>

      {/* Subtle Bottom Footer */}
      <div className="absolute bottom-10 text-gray-400 text-xs font-bold uppercase tracking-[0.2em]">
        AI Job Finder • Error Protocol 404
      </div>
    </div>
  );
}   