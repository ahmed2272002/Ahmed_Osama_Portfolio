import Image from 'next/image';
import NutriPlan from '../assets/NutriPlan.png'
import Portfolio from '../assets/Portflio.png'
import Clarity from '../assets/Clarity.png'
import { ArrowUpRight } from 'lucide-react';

export default function MoreProjects() {
  return (
    <section className='mt-10'>
      <div className="container border-b-1 border-black dark:border-border pb-7 ">
        <h2 className=" text-xl mb-8 font-mono"><span className=" text-[#ff5232]">02</span> / More Projects <span className=" text-[#ff5232]">ــ</span></h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4 my-4">
          <div className="xl:col-span-4 border-2 border-[#DDD4CA] dark:border-border p-3 rounded-md hover:scale-105 cursor-pointer duration-300">
            <Image src={NutriPlan} className='w-full object-cover rounded-md' width={300} height={300} alt='NutriPlan'/>
            <h2 className=' mt-2 font-Open-sans font-bold'>NutriPlan</h2>
            <p className=' font-sans text-[13px] my-2'>A nutrition app for discovering healthy recipes, scanning products, and tracking protein, carbs, and calories in every meal.</p>
            <p className=' font-Open-sans flex flex-wrap items-center gap-2 text-[12px]'>React js <span>.</span> JavaScript <span>.</span> Tailwind <span>.</span> <a href='https://ahmed2272002.github.io/Ahmed-Osama-Man-Thu-7-30---10-30---01128957920---EXAM-2/' className=' group hover:text-[#ff5232] duration-300'>Preview <ArrowUpRight className=' inline group-hover:rotate-45 duration-300' size={15} /></a></p>
          </div>

          <div className="xl:col-span-4 border-2 border-[#DDD4CA] dark:border-border p-3 rounded-md hover:scale-105 cursor-pointer duration-300">
            <Image src={Portfolio} className='w-full object-cover rounded-md' width={300} height={300} alt='Portfolio'/>
            <h2 className=' mt-2 font-Open-sans font-bold'>Portfolio</h2>
            <p className=' font-sans text-[13px] my-2'>A dark Arabic RTL portfolio for a frontend developer, showcasing his work, experience, and skills with a theme toggle.</p>
            <p className=' font-Open-sans flex flex-wrap items-center gap-2 text-[12px]'>HTML5 <span>.</span> CSS3 <span>.</span> JavaScript <span>.</span> Tailwind <span>.</span> <a href='https://ahmed2272002.github.io/Ahmed-Osama-Man-Thu-7-30---10-30-Assignment-10---01128957920/' className=' group hover:text-[#ff5232] duration-300'>Preview <ArrowUpRight className=' inline group-hover:rotate-45 duration-300' size={15} /></a></p>
          </div>

          <div className="xl:col-span-4 border-2 border-[#DDD4CA] dark:border-border p-3 rounded-md hover:scale-105 cursor-pointer duration-300">
            <Image src={Clarity} className='w-full object-cover rounded-md' width={300} height={300} alt='Clarity'/>
            <h2 className=' mt-2 font-Open-sans font-bold'>Clarity</h2>
            <p className=' font-sans text-[13px] my-2'>A landing page for a digital agency showcasing its web and mobile services, technology, and client testimonials.</p>
            <p className=' font-Open-sans flex flex-wrap items-center gap-2 text-[12px]'> HTML5 <span>.</span> CSS3 <span>.</span> BootStrap <span>.</span> <a href='https://ahmed2272002.github.io/Clarity/' className=' group hover:text-[#ff5232] duration-300'>Preview <ArrowUpRight className=' inline group-hover:rotate-45 duration-300' size={15} /></a></p>
          </div>
        </div>
      </div>
    </section>
  )
}
