'use client';
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ShowHeaderOptions from "./ShowHeaderOptions";
import PostSection from "./user/postSection";
import JobPost from "./jobfinder/jobpost";
import NetworkingPage from "../networking/networking";
import MessagePage from "./messaging/page";


export default function Page() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("PostSection");
  const [data,setdata]= useState();
 useEffect(() => {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    router.push("/auth/login");
  }
}, []);

useEffect(() => {
  const storedUser = JSON.parse(localStorage.getItem("user"));  // FIXED
  if (!storedUser) return;

  const id = storedUser.id;  // FIXED

  const getProfileInfo = async () => {
    let res = await fetch("http://127.0.0.1:8000/user/getProfileInfo", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ user_id: id }) // FIXED (your backend expects user_id)
    });

    let data = await res.json();
    if (res.ok) {
      const userData = data.profile;
      delete userData.password;

      setdata(userData);

      // Save directly
      localStorage.setItem("user", JSON.stringify(userData));  // FIXED
    }
  };

  getProfileInfo();
}, []);

  

  const renderSection = () => {
    switch (activeSection) {
      case "PostSection":
        return <PostSection />;
      case "Networking":
        return <NetworkingPage />
      case "FindJobs":
        return <JobPost />
      case "Messaging":
        return <MessagePage />


      default:
        return <PostSection />;
    }
  };

  return (
    <div>
      <ShowHeaderOptions
        setActivePage={setActiveSection}
        activePage={activeSection}
      />
      {renderSection()}
    </div>
  );
}
