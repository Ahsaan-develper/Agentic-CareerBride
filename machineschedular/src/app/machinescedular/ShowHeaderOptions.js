

export default function ShowHeaderOptions({ activePage, setActivePage }) {

  return (

    <div className=" shadow-2xl fade-upward  flex  justify-around items-center rounded-2xl ml-2 mr-2 mt-2 text-[#D2C1B6] bg-[#1B3C53] h-20">
      <button
        className="w-32 hover:font-semibold text-sm sm:text-base md:text-2xl"
        onClick={() => setActivePage("PostSection")}
      >
        Posts
      </button>
       <button className="w-32 hover:font-semibold text-sm sm:text-base md:text-2xl"
        onClick={()=>setActivePage("Networking")}
        >Networking
        </button>
      <button
        className="w-32 hover:font-semibold text-sm sm:text-base md:text-2xl"
        onClick={() => setActivePage("FindJobs")}
      >
        Find Jobs
      </button>
       <button
        className="w-32 hover:font-semibold text-sm sm:text-base md:text-2xl"
        onClick={() => setActivePage("Messaging")}
      >
        Messaging
      </button>
   
    </div>
  );
}
