import React from "react";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <section className=" mt-15" id="contact">
      <div className="container">
        <div className="body">
          <h2 className=" text-xl mb-10 font-mono">
            <span className=" text-[#ff5232]">06</span> / Contact With Me
          </h2>

          <p className="text-4xl sm:text-6xl lg:text-8xl font-accent tracking-wider text-center font-bold">Let's build something <span className=" block text-[#ff5232]"> worth shipping.</span></p>

          <div className=" text-center mt-12">
            <a href="mailto:ahmed.oe.227@gmail.com" className=" text-lg sm:text-2xl font-bold tracking-wider text-[#ff5232] font-accent hover:underline ">ahmed.oe.227@gmail.com</a>
          </div>

          <ul className=" flex items-center justify-center mt-5 gap-3 sm:gap-4">
            <li><a href="https://wa.me/a7mos22" className="rounded-full p-3 bg-black text-white block hover:bg-[#ff5232] duration-300"><FaWhatsapp size={25} /></a></li>
            <li><a href="https://www.instagram.com/a7med_web.dev/" className="rounded-full p-3 bg-black text-white block hover:bg-[#ff5232] duration-300"><FaInstagram size={25} /></a></li>
            <li><a href="https://www.linkedin.com/in/ahmed-osama-182a831ba?utm_source=share_via&utm_content=profile&utm_medium=member_android" className="rounded-full p-3 bg-black text-white block hover:bg-[#ff5232] duration-300"><FaLinkedin size={25} /></a></li>
            <li><a href="https://github.com/ahmed2272002" className="rounded-full p-3 bg-black text-white block hover:bg-[#ff5232] duration-300"><FaGithub size={25} /></a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
