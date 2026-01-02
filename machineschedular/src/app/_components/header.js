  'use client'

  import { useRouter } from "next/navigation";

  export default function HeaderFirstPage() {
    
    const router = useRouter();
    const scrollSection = (id) => {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    };

    return (
      <div className="fixed top-0 left-0 w-full z-50 bg-[#1B3C53] flex fade-in flex-wrap items-center justify-around py-3 px-6 text-[#D2C1B6]">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
            <img
            className="w-12 h-12 object-cover rounded-2xl"
            src="logo.png"
            alt="Job Logo"
          />
          <h1 className="font-bold text-4xl sm:text-2xl mr-3">Agentic Career Bridge</h1>
        
        </div>

        {/* Navigation (Hidden on small screens) */}
        <ul className="hidden md:flex justify-center items-center gap-6 font-semibold">
          <li
            onClick={() => scrollSection("home")}
            className="relative after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#D2C1B6] after:transition-all after:duration-500 hover:after:w-full cursor-pointer"
          >
            Home
          </li>
          <li
            onClick={() => scrollSection("about")}
            className="relative after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#D2C1B6] after:transition-all after:duration-500 hover:after:w-full cursor-pointer"
          >
            About Us
          </li>
          <li
            onClick={() => scrollSection("services")}
            className="relative after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#D2C1B6] after:transition-all after:duration-500 hover:after:w-full cursor-pointer"
          >
            Services
          </li>
        </ul>

        {/* Buttons */}
        <div className="flex gap-3 mt-3 md:mt-0">
          {/* Login Button */}
          <button onClick={()=>router.push('/auth/login')}
            className="relative overflow-hidden cursor-pointer border px-4 py-2 border-[#D2C1B6] text-[#D2C1B6]
            before:absolute before:top-0 before:left-0 before:w-0 before:h-full before:bg-[#D2C1B6]
            before:transition-all before:duration-500 hover:before:w-full
            hover:text-[#1B3C53] rounded-lg transition-all duration-500 ease-in-out"
          >
            <span className="relative z-10">Login</span>
          </button>

          {/* Sign Up Button */}
          <button onClick={()=>router.push('/auth/signup')}
            className="relative overflow-hidden cursor-pointer border px-4 py-2 border-[#D2C1B6] text-[#D2C1B6]
            before:absolute before:top-0 before:left-0 before:w-0 before:h-full before:bg-[#D2C1B6]
            before:transition-all before:duration-500 hover:before:w-full
            hover:text-[#1B3C53] rounded-lg transition-all duration-500 ease-in-out"
          >
            <span className="relative z-10">Sign Up</span>
          </button>
        </div>
      </div>
    );
  }
