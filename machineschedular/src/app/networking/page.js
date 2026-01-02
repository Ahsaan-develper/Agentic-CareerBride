"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ShowNetworkConnection() {
  const [searchUsername, setSearchUsername] = useState("");
  const [ConnectionsData, setConnectionsData] = useState([]);
  const [userData ,setUserData]= useState("");
  const [searchUserData, setSearchUserData] = useState([]);
  const router = useRouter();
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setUserData(user)
    if (user) {
      const fetchAllConnections = async () => {
        let res = await fetch(
          "http://127.0.0.1:8000/network/get/All/connections",
          {
            method: "Post",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ user_id: user.id }),
          }
        );
        let data = await res.json();
        if (res.ok) {
          setConnectionsData(data.detailsOfConnections);
        }
      };
      fetchAllConnections();
    }
  }, []);
 
  

  const handleSearchConnection = async () => {
    if (!searchUsername.trim()){
      setSearchUserData([]);
      return;
    }
    let res = await fetch ("http://127.0.0.1:8000/network/search/network",{
      method:"Post",
      headers:{"content-type":"application/json"},
      body:JSON.stringify({user_id :userData.id,username:searchUsername})
    })
    let data = await res.json();
    if (res.ok){
      setSearchUserData(data.results || []);
    }
  };

  
  const handleDeleteConnection = async(other_user_id)=>{
    let res = await fetch("http://127.0.0.1:8000/network/Delete/Network",{
        method:"Delete",
        headers:{"content-type":"application/json"},
        body:JSON.stringify({user_id : userData.id,other_user_id:other_user_id })
    })
    let data = await res.json();
    if (res.ok){
        setConnectionsData (prev =>prev.filter(item =>item.id !== other_user_id))
        setSearchUserData(prev => prev.filter(item => item.id !== other_user_id));
    }
  }
  
  const dispplayConnections = searchUserData.length >0 ? searchUserData : ConnectionsData;
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="bg-[#F4F4F4] h-[500px]  w-200  overflow-auto">
        <div className="flex justify-around mt-7 items-center ">
          <p className="text-[#234C6A] font-bold text-2xl">All Connections</p>
          <div className="flex gap-2 border-2  text-[#234C6A]  p-1 rounded-2xl ">
            <label
              className="text-[#234C6A] font-bold "
              onClick={handleSearchConnection}
            >
              Search
            </label>
            <input
              value={searchUsername}
              placeholder="Search any connection ..."
              onChange={(e) => setSearchUsername(e.target.value)}
              className="outline-none  w-[250px]  "

            />
          </div>
        </div>
        {dispplayConnections.length > 0 ? (
          dispplayConnections.map((item) => {
            return (
              <div
                key={item.id}
                className="mt-20 flex justify-around bg-white shadow-2xl p-3 rounded-2xl w-[80%] mx-auto"
              >
                <div className="flex justify-center  gap-3">
                  <img
                    src={item.img}
                    alt="userIcon"
                    className="rounded-full h-12 w-12"
                  />
                  <h2 className="font-bold text-[#234C6A]">{item.username} </h2>
                </div>
                <div className="flex gap-5 items-center">
                  <button onClick={()=>router.push(`/machinescedular/messaging?chatting=${item.id}`)} className="text-[#234C6A] font-bold border-2 rounded-2xl p-1 cursor-pointer">Message</button>
                <p
                  onClick={()=>handleDeleteConnection(item.id)}
                  className="font-bold text-2xl cursor-pointer   text-[#234C6A] "
                >
                  X
                </p>
              </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-[#234C6A] font-semibold mt-10">
            No connections yet
          </p>
        )}
      </div>
    </div>
  );
}
