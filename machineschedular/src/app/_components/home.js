import { useRouter } from "next/navigation";


export default function Home() {
  const router = useRouter();
  return (
    <div className="mt-20">
      {/* <h2 className="ml-100  text-5xl move_text text-[#234d6d] font-extrabold">Welcome to Ai Machine Scedular </h2> */}
      <div id="home" className=" flex flex-col md:flex-row items-center justify-around px-10 py-16 bg-gray-50 relative">
        {/* Left Section - Text */}
        <div className="md:w-1/2 move-left w-full space-y-5 text-center md:text-left">
          <h1 className="text-[#1B3C53] font-bold text-3xl md:text-5xl leading-snug ">
            Agentic AI CareerBridge to Find Jobs Across the World
          </h1>
          <p className="text-[#1B3C53] text-lg">
            A trusted and reliable platform to find jobs and connect skilled professionals with global opportunities.
          </p>
          <button onClick={()=>router.push("/auth/login")}  className="bg-[#1B3C53] text-white px-6 py-3 rounded-lg hover:bg-[#234d6d] transition-all duration-300">
            Get Started
          </button>
        </div>

        {/* Right Section - Image */}
        <div className="md:w-1/2 move-right w-full mt-10 md:mt-0 flex justify-center hover:scale-105 duration-500">
          <img
            className="rounded-2xl shadow-lg w-full md:w-[90%] h-auto object-cover"
            src="https://i.insider.com/660c5f6c1caec1275a6c1a67?width=700"
            alt="AI Job Finder"
          />
        </div>
      </div>

      {/* Bottom Animated Text */}
      <div className="fade-in flex items-center justify-center">
        <h1 className="animated-text text-[#1B3C53] text-2xl sm:text-3xl md:text-4xl font-bold px-10 sm:px-20 py-10 sm:py-16 border-2 border-[#1B3C53] rounded-2xl backdrop-blur-sm hover:-translate-y-4 duration-300 text-center">
          Looking for Amazing Opportunities
        </h1>
      </div>
    </div>
  );
}
