
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState,  } from "react";

export default function NetworkingPage() {
  const [userprofileData, setUserprofileData] = useState([]);
  const [request, setRequest] = useState(null);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [username , setUsername]= useState(null);
  const [user_id,setUserid]= useState([]);
  const router= useRouter();
  const [total , setTotal ]=  useState([]);
 const user = useRef(null); 

// Fetch function outside useEffect so it NEVER re-creates (stable)
const getUserProfileData = async (id) => {

  try {
    const res = await fetch(
      `http://127.0.0.1:8000/network/getEveryUserProfile/${id}`
    );

    const data = await res.json();

    if (res.ok) {
      setUserprofileData(data.ProfileInfo);
    }
  } catch (error) {
    console.error("Error loading profile:", error);
  }
};

useEffect(() => {
  // 1️⃣ Load user from localStorage (THIS DOES NOT RE-RENDER)
  user.current = JSON.parse(localStorage.getItem("user"));

  if (!user.current) return;

  // 2️⃣ Extract ID
  const id = user.current.id;
  setUsername(user.current.username)

  // 3️⃣ Store ID in state (causes only 1 re-render)
  setUserid(id);

  // 4️⃣ Fetch API once using the ID (NOT user_id)
  getUserProfileData(id);

}, []);     // ← runs only ONE time



  
//  to get all connectionn sent 
  useEffect(() => {
    let user = JSON.parse(localStorage.getItem("user"));
    const getRequestSend = async () => {
      let res = await fetch("http://127.0.0.1:8000/network/receive/request", {
        method: "Post",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ user_id: user.id }),
      });
      let data = await res.json();
      if (res.ok) {
        setRequest(data.userRequest);
      } else {
        setRequest([]);
      }
    };
    getRequestSend();
  }, []);

  // use to send request to other ids 
  const handleSendRequest = async (sender_id, receiver_id, username, img) => {  
    
    let res = await fetch("http://127.0.0.1:8000/network/RequestSend", {
      method: "Post",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        sender_id,
        receiver_id,
        username,
        img,
        status: "pending",
      }),
    });
    let data = await res.json();
    if (res.ok) {
      setPendingRequests([...pendingRequests, receiver_id]);
    }
  };
// for accept of request
  const handleAcceptRequest = async (req_id) => {
    let res = await fetch(`http://127.0.0.1:8000/network/accept/${req_id}`, {
      method: "Post",
    });
    let result = await res.json();
    if (!res.ok) {
      console.log(result.detail);
    } else {
      setRequest((prev) => prev.filter((r) => r.id !== req_id));
    }
  };
  // for camcel a request 
  const handleDeleteRequest = async (req_id) => {
    let res = await fetch(`http://127.0.0.1:8000/network/cancel/${req_id}`, {
      method: "Delete",
    });
    let result = await res.json();
    if (!res.ok) {
      console.log(result.detail);
    } else {
      setRequest((prev) => prev.filter((r) => r.id !== req_id));
    }
  };

  // for handle pending request issue 
  useEffect(()=>{
    let user = JSON.parse(localStorage.getItem("user"));
    let id = user.id;
     const getPendingFormData = async ()=>{
      let res = await fetch(`http://127.0.0.1:8000/network/getSendRequest/${id}`,{
        method:"get",
      });
      let data = await res.json();
        if(res.ok){
          let ids = data.pending.map(r=> r.receiver_id);
          setPendingRequests(ids);
        }
     }
     getPendingFormData();
  },[])
 

  // to get how many connectios are connected 
  useEffect(()=>{
    
      const fetchAllConnections = async () => {
        let res = await fetch(
          "http://127.0.0.1:8000/network/get/All/connections",
          {
            method: "Post",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({user_id}),
          }
        );
        let data = await res.json();
        if (res.ok) {
         setTotal(data.detailsOfConnections) ;
        }
      };
      fetchAllConnections();
  },[user_id])


  return (
    <div className="min-h-screen bg-[#F4F4F4]">
      {/* Connection request header   */}
      {request && request.length > 0 ? (
        request.map((reqItem) => (
          <div
            key={reqItem.id}
            className="w-full h-20 shadow-2xl rounded-2xl bg-white flex justify-around mt-4 text-2xl sm:text-sm"
          >
            <div className="flex items-center ml-10 ">
              <img
                className="w-15 h-15 rounded-full object-cover border-2"
                src={reqItem.img || "no image"}
                alt="profilePic"
              />
              <h3 className="ml-5 font-bold md:text-2xl text-[#0C2B4E] sm:text-sm">
                {reqItem.username}
              </h3>
              <p className="text-sm text-[#0C2B4E] ml-10">
                sent you a connection request
              </p>
            </div>
            <div className="flex gap-10">
              <button
                onClick={() => handleDeleteRequest(reqItem.id)}
                className="text-2xl text-[#0C2B4E] font-bold hover:-translate-y-3 transition-all duration-700"
              >
                cancel
              </button>
              <button
                onClick={() => handleAcceptRequest(reqItem.id)}
                className="text-2xl text-[#0C2B4E] font-bold hover:-translate-y-3 transition-all duration-700"
              >
                accept
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="flex items-center justify-center ml-10">
          <h3 className="text-xl text-[#0C2B4E] font-semibold">
            No connection requests available
          </h3>
        </div>
      )}
        <div className="bg-white flex justify-around mt-10 items-center w-full h-20">
            <p onClick={()=>router.push("/networking")} className="cursor-pointer font-bold text-2xl text-[#1A3D64]">See all connections </p>
            <p className="text-[#1A3D64]">Total : {total.length}</p>
        </div>
      {/* otehr connection profiles  */}
      <div className=" rounded-2xl shadow-2xl mt-10 w-full flex flex-wrap bg-white ">
        {userprofileData.map((item) => {
          return (
            <div
              key={item.id}
              className="h-70 rounded-2xl flex border-t-2 border-white mt-5 mb-5 flex-col items-center bg-[#1A3D64] shadow-2xl w-60 ml-10 hover:scale-105 duration-500"
            >
              <img
                className="w-30 h-30 mt-4 rounded-full border-2 "
                src={item.img}
                alt="ProfilePic"
              />
              <h2 className="font-bold text-white  text-3xl">
                {item.username}
              </h2>
              <p className="text-white flex flex-wrap">
                {item.desc || "no skill is add"}{" "}
              </p>
              <button
                onClick={() =>
                  handleSendRequest(user_id, item.id, user.current.username, item.img)
                }
                className={`mt-10 border-2 text-white rounded-3xl w-30 h-8 font-semibold border-white hover:bg-white hover:text-[#0C2B4E] duration-500 cursor-pointer`}
              >
                {pendingRequests.includes(item.id) ? "Pending" : "Connect"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
