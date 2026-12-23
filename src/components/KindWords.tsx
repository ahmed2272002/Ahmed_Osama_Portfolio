import { Quote, Sparkle } from 'lucide-react';
import React from 'react'

export default function KindWords() {
  return (
    <section className=" mt-20" id="about">
      <div className="container">
        <div className="body">
          <h2 className=" text-xl mb-8 font-mono">
            <span className=" text-[#ff5232]">05</span> / KIND WORDS
          </h2>

          <div className=" flex items-center justify-between gap-4 md:gap-12 min-[1800px]:gap-70">
            <p className="w-[65%] min-[1800px]:w-[50%] text-4xl sm:text-6xl lg:text-8xl font-display leading-tight lg:leading-[98px] relative after:absolute after:w-20 after:h-2 after:bg-[#ff5232] after:-bottom-3 after:left-0  after:rounded-2xl ">
              What People{" "}
              <span className=" block text-[#ff5232]">
                Say <span className=' text-black dark:text-foreground'>About Me.</span>
              </span>
              
            </p>
            <p className=" text-5xl md:text-7xl lg:text-[8rem] scale-x-[1.2] scale-y-[1.2] lg:scale-x-[2.8] lg:scale-y-[2.3] lg:me-[1.1em] font-Open-sans font-bold text-transparent [-webkit-text-stroke:1.5px_#B8AA9A] dark:[-webkit-text-stroke:1.5px_#657087]">
              05
            </p>
          </div>
          <p className="my-8 font-Open-sans text-md w-full md:w-[60%] xl:w-[40%]">
            Real feedback from clients, colleagues, and friends who've worked with me.
          </p>


          <div className="flex flex-wrap items-center gap-5">
            <div className="w-full md:w-[calc(50%-0.625rem)] xl:w-[31%] border border-[#e2d3c6] dark:border-border rounded-xl p-3 min-h-[180px]">
                <span className=' block'><Quote color='#ff5232' fill='#ff5232' className=' rotate-180' size={30} /></span>
                <p className=' font-Open-sans my-3 text-md'>&ldquo; Ahmed is an exceptional frontend developer. His attention to detail, clean code, and problem-solving skills are truly impressive.&rdquo;</p>
            </div>

            <div className="w-full md:w-[calc(50%-0.625rem)] xl:w-[31%] border border-[#e2d3c6] dark:border-border rounded-xl p-3 min-h-[180px]">
                <span className=' block'><Quote color='#ff5232' fill='#ff5232' className=' rotate-180' size={30} /></span>
                <p className=' font-Open-sans my-3 text-md'>&ldquo;Working with Ahmed was a great experience. His design sense and technical precision made the entire process seamless.&rdquo;</p>
            </div>

            <div className="w-full md:w-[calc(50%-0.625rem)] xl:w-[31%] border border-[#e2d3c6] dark:border-border rounded-xl p-3 min-h-[180px]">
                <span className=' block'><Quote color='#ff5232' fill='#ff5232' className=' rotate-180' size={30} /></span>
                <p className=' font-Open-sans my-3 text-md'>&ldquo;Ahmed consistently delivered high-quality work, combining creativity, performance, and professionalism.&rdquo;</p>
            </div>
          </div>          
        
          
          <div className=" mt-10"><Sparkle size={36} fill="#ff5232" color="#ff5232" className="ms-auto"/></div>
        </div>
      </div>
    </section>
  )
}
