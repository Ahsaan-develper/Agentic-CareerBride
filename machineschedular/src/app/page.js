'use client'
import { useEffect } from "react";
import AboutUs from "./_components/about";
import Footer from "./_components/footer";
import HeaderFirstPage from "./_components/header";
import Home from "./_components/home";
import { useRouter } from "next/navigation";
import Services from "./_components/services";

export default function Page (){
  const router = useRouter();
  useEffect(()=>{
    let user = localStorage.getItem('user');
    if (user){
      router.push('/machinescedular')
    }
  },[])
  return(
    <div>
      <HeaderFirstPage />
      <Home />
      <AboutUs />
      <Services />
      <Footer/>
    </div>
  )
}