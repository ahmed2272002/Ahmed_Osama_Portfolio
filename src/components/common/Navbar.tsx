"use client"
import { CircleArrowRight, Menu, MoveUpRight, X } from "lucide-react";
import { Button } from "../ui/button";
import { ThemeToggle } from "../ThemeToggle";
import { useEffect, useState } from "react";


export default function Navbar() {

 const [hash, setHash] = useState("");
 const [sidebarState, setSidebarState] = useState(false)

 useEffect(() => {
    const sections = [
      document.getElementById("work"),
      document.getElementById("skills"),
      document.getElementById("about"),
      document.getElementById("contact"),
    ];
    let frame = 0;

    const updateActive = () => {
      frame = 0;
      let current = "";
      const marker = window.innerHeight * 0.3;

      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= marker) {
          current = "#" + section.id;
        }
      }

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 && sections[3]) {
        current = "#contact";
      }

      setHash((previous) => previous === current ? previous : current);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  function handleSideBar(x : boolean){
    if(x == true){
        setSidebarState(false)
    }
    else{
        setSidebarState(true)
    }
  }

  return (
    <header className="relative overflow-x-clip">
        {/* large screen */}
        <nav className=' hidden lg:block py-5'>
            <div className="container flex items-center justify-between">
                <div className="logo">
                    <h2 className='font-Open-sans font-bold text-black dark:text-foreground text-4xl'>AO<span className='text-[#e23a1c]'>.</span></h2>
                </div>

                <ul className=' flex items-center gap-4'>
                    <li><a className={hash === "#work" ? "font-Open-sans font-bold active" : "font-Open-sans font-bold"} href="#work">Work</a></li>
                    <li><a className={hash === "#skills" ? "font-Open-sans font-bold active" : "font-Open-sans font-bold"} href="#skills">Skills</a></li>
                    <li><a className={hash === "#about" ? "font-Open-sans font-bold active" : "font-Open-sans font-bold"} href="#about">About</a></li>
                    <li><a className={hash === "#contact" ? "font-Open-sans font-bold active" : "font-Open-sans font-bold"} href="#contact">Contact</a></li>
                </ul>


                <div className=" flex items-center gap-4">
                    <ThemeToggle />
                    <a href="#contact"><Button className=" font-Open-sans bg-transparent border-[1.5px] border-black dark:border-border text-black dark:text-foreground font-semibold p-4 cursor-pointer hover:bg-transparent hover:scale-105 duration-300">Let's Talk <MoveUpRight className=" text-[#FF5232]"/></Button></a>
                </div>
            </div>
        </nav>

        {/* mobile */}
        <nav className=" block lg:hidden py-5">
            <div className="container flex items-center justify-between">
                <div className="logo">
                    <h2 className='font-Open-sans font-bold text-black dark:text-foreground text-2xl'>AO<span className='text-[#e23a1c]'>.</span></h2>
                </div>
                <div className=" flex items-center gap-3">
                    <ThemeToggle />
                    <Button onClick={()=>handleSideBar(sidebarState)} className=" bg-transparent cursor-pointer text-black dark:text-foreground hover:bg-transparent"><Menu /></Button>
                </div>
            </div>
        </nav>

        {/* sidebar */}
        <div className={`block lg:hidden sidebar absolute z-50 right-0 top-18 h-[calc(100dvh-4.5rem)] overflow-y-auto w-full bg-[#F7EFE9] dark:bg-background duration-300 ${
    sidebarState
      ? "translate-x-0"
      : "translate-x-[100%] pointer-events-none"
  }`}>
            <ul className=" flex flex-col gap-4 text-5xl">
                <li className="border-t-2 border-[#e8e1db] dark:border-border pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#work" ? " active" : "")} href="#work"><sup className=" text-[15px] me-5">01</sup>Work <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
                <li className="border-t-2 border-[#e8e1db] dark:border-border pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#skills" ? " active" : "")} href="#skills"><sup className=" text-[15px] me-5">02</sup>Skills <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
                <li className="border-t-2 border-[#e8e1db] dark:border-border pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#about" ? " active" : "")} href="#about"><sup className=" text-[15px] me-5">03</sup>About <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
                <li className="border-t-2 border-[#e8e1db] dark:border-border pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#contact" ? " active" : "")} href="#contact"><sup className=" text-[15px] me-5">04</sup>Contact <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
            </ul>
            <div className="container"><a href="#contact"><Button className=" w-full mt-10 py-6 font-Open-sans bg-[#FF5232] cursor-pointer rounded-md">Let's Talk <MoveUpRight/></Button></a></div>
            <a href="mailto:ahmed.oe.227@gmail.com" className=" text-center mt-5 block underline hover:text-[#FF5232] duration-200">ahmed.oe.227@gmail.com</a>
            <ul className=" mt-5 flex justify-center items-center gap-4">
                <li><a href="" className="hover:underline duration-200">GitHub</a></li>
                <span className=" text-[#FF5232] text-2xl">.</span>
                <li><a href="" className="hover:underline duration-200">LinkedIn</a></li>
                <span className=" text-[#FF5232] text-2xl">.</span>
                <li><a href="" className="hover:underline duration-200">Instagram</a></li>
            </ul>
        </div>
    </header>
  )
}
