"use client"

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react"
import freshCart from '../assets/freshcart.png'
import routePost from '../assets/routepost.png'
import cinevo from '../assets/cinevo.png'

export default function WorkSection() {

  const [activeProject, setActiveProject] = useState("cinevo")

  return (
    <section id="work" >
      <div className="container border-b-1 border-black dark:border-border pb-2">
        <h2 className=" text-xl mb-8 font-mono"><span className=" text-[#ff5232]">01</span> / Selected Work <span className=" text-[#ff5232]">ــ</span></h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Fixed Part */}
          <div className="min-w-0 lg:col-span-6">
            <div onClick={() => setActiveProject("cinevo")} className="flex flex-wrap sm:flex-nowrap cursor-pointer border-b-1 border-black dark:border-border pb-4 mb-4 group">
              <p className=" text-[#ff5232] font-bold font-Open-sans text-2xl w-[15%] sm:w-[10%]">01</p>
              <h3 className="w-[85%] sm:w-[50%] font-display mt-3 text-4xl md:text-5xl group-hover:text-[#ff5232] duration-200">Cinevo <span className=" font-Open-sans text-[12px] mt-1 block">Movie, TV & Anime Discovery Platform</span></h3>
              <div className=" w-full sm:w-auto text-[11px] mt-4 font-display tracking-wide font-light group-hover:text-[#ff5232] duration-200">Movie, TV & Anime Discovery Platform <span className="block mt-2 font-Open-sans font-bold">Next.js <span className=" font-black">.</span> TypeScript <span className=" font-black">.</span> TMDB API</span> <div className="flex flex-wrap gap-4 items-center mt-1"><a href="https://github.com/ahmed2272002/Cinevo" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Github <ArrowUpRight size={12} /></a> <a href="https://cinevo-sigma.vercel.app/" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Live Demo <ArrowUpRight size={12} /></a></div></div>
            </div>

            <div onClick={() => setActiveProject("freshCart")} className="flex flex-wrap sm:flex-nowrap cursor-pointer border-b-1 border-black dark:border-border pb-4 mb-4 group">
              <p className=" text-[#ff5232] font-bold font-Open-sans text-2xl w-[15%] sm:w-[10%]">02</p>
              <h3 className="w-[85%] sm:w-[50%] font-display mt-3 text-4xl md:text-5xl group-hover:text-[#ff5232] duration-200">FreshCart <span className=" font-Open-sans text-[12px] mt-1 block">Modern E-Commerce Platform</span></h3>
              <div className=" w-full sm:w-auto text-[11px] mt-4 font-display tracking-wide font-light group-hover:text-[#ff5232] duration-200">Modern E-Commerce Platform <span className="block mt-2 font-Open-sans font-bold">Next.js <span className=" font-black">.</span>TypeScript <span className=" font-black"> . </span>FreshCart API</span> <div className="flex flex-wrap gap-4 items-center mt-1"><a href="https://github.com/ahmed2272002/Fresh-Cart-Ecommerce" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Github <ArrowUpRight size={12} /></a> <a href="https://freshcartecommerce.vercel.app" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Live Demo <ArrowUpRight size={12} /></a></div></div>
            </div>

            <div onClick={() => setActiveProject("routPost")} className="flex flex-wrap sm:flex-nowrap cursor-pointer border-b-1 border-black dark:border-border pb-4 mb-4 group">
              <p className=" text-[#ff5232] font-bold font-Open-sans text-2xl w-[15%] sm:w-[10%]">03</p>
              <h3 className="w-[85%] sm:w-[50%] font-display mt-3 text-4xl md:text-5xl group-hover:text-[#ff5232] duration-200">RoutPost <span className=" font-Open-sans text-[12px] mt-1 block">Social Media Web Application</span></h3>
              <div className=" w-full sm:w-auto text-[11px] mt-4 font-display tracking-wide font-light group-hover:text-[#ff5232] duration-200">Social Media Web Application <span className="block mt-2 font-Open-sans font-bold">React.js <span className=" font-black">.</span> TypeScript <span className=" font-black">.</span> RoutPost API</span> <div className="flex flex-wrap gap-4 items-center mt-1"><a href="https://github.com/ahmed2272002/Social-app" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Github <ArrowUpRight size={12} /></a> <a href="https://social-app-lyart-mu.vercel.app/feed" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Live Demo <ArrowUpRight size={12} /></a></div></div>
            </div>
          </div>

          {/* Dynamic Part */}
          <div className="min-w-0 lg:col-span-6">
            {activeProject === "cinevo" && <div className="flex flex-col justify-center items-center relative">
                <Image src={cinevo} className=" object-cover w-full" width={500} height={500} alt="cinevo"/>
                <p className=" absolute bottom-5 font-mono text-[12px] tracking-tighter">Click on Live Demo To Preview <span className="text-[#ff5232]">ــ</span> </p>
                </div>}
            {activeProject === "freshCart" && <div className="flex justify-center items-center relative">
                <Image src={freshCart} className=" object-cover w-full" width={500} height={500} alt="FreshCart"/>
                <p className=" absolute bottom-5 font-mono text-[12px] tracking-tighter">Click on Live Demo To Preview <span className="text-[#ff5232]">ــ</span> </p>
                </div>}
            {activeProject === "routPost" && <div className="flex justify-center items-center relative">
                <Image src={routePost} className=" object-cover w-full" width={500} height={500} alt="FreshCart"/>
                <p className=" absolute bottom-5 font-mono text-[12px] tracking-tighter">Click on Live Demo To Preview <span className="text-[#ff5232]">ــ</span> </p>
                </div>}
          </div>

        </div>
      </div>
    </section>
  )
}