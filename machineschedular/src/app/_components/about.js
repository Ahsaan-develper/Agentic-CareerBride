export default function AboutUs() {
  return (
    <div id="about" className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-20 bg-gradient-to-br from-[#F9FAFB] to-[#E3EAF0] text-[#1B3C53]">
      
      {/* Left Section - Text Content */}
      <div className="md:w-1/2 space-y-6 move-left text-center md:text-left ">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          About <span className="text-[#234C6A]">AI CareerBridge</span>
        </h1>
        <p className="text-lg leading-relaxed text-gray-700">
          Our mission is to revolutionize the way people find jobs by using 
          <span className="font-semibold text-[#1B3C53]"> Artificial Intelligence</span> 
          to match candidates with their perfect roles across the world.
        </p>
        <p className="text-md text-gray-600">
          We combine machine learning and smart automation to understand job requirements, 
          analyze candidate profiles, and connect them instantly with the right employers.
        </p>
       
      </div>

      {/* Right Section - Image */}
      <div className="md:w-1/2 mt-10 fade-in md:mt-0 relative flex justify-center hover:scale-105 duration-500">
        <img
          src="https://images.unsplash.com/photo-1560264280-88b68371db39?auto=format&fit=crop&w=800&q=80"
          alt="AI Collaboration"
          className="rounded-2xl w-full md:w-[85%] h-auto object-cover shadow-2xl"
        />
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#1B3C53]/60 to-transparent"></div>
      </div>
    </div>
  );
}
