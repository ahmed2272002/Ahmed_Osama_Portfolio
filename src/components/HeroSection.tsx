import Image from 'next/image';
import { Button } from './ui/button';
import { ArrowUpRight, Dot, Download } from 'lucide-react';
import me from '../assets/Me.jpeg'

export default function HeroSection() {
  return (
    <>
    <main className=' mt-3'>
        <div className="container">
            <div className="body">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
                        <h3 className='ms-4 font-mono text-[15px]'>PORTFOLIO <span className=' text-[#FF5232] font-bold'>-</span> {new Date().getFullYear()} <span className=' text-[#FF5232] font-bold'>-</span></h3>

                        <div className='relative w-fit max-w-full lg:w-full'>
                            <h1 className=' font-display text-[clamp(3.5rem,15vw,9rem)] lg:text-[clamp(4rem,15vw,17rem)] leading-[1] mt-5'>AHMED OSAMA</h1>
                            <h2 className='absolute z-10 top-[35%] sm:top-[30%] right-0 sm:right-2 lg:right-10 whitespace-nowrap -rotate-2 font-accent text-[clamp(2rem,7vw,5rem)] lg:text-[clamp(3.5rem,7vw,7.5rem)] italic leading-[0.85] tracking-[-0.03em] text-[#FF5232] font-semibold [text-shadow:5px_7px_0_#0B0B0D9D,0_24px_55px_rgba(11,11,13,0.55)]'>Frontend <span className='block ms-6 md:ms-15'>Developer</span></h2>
                        </div>

                        <h3 className=' uppercase text-xl mt-3 font-mono'>Frontend Developer <span className='text-[#FF5232] '>ــ</span></h3>

                        <p className=' font-serif mt-2 text-[17px] w-full md:w-[70%]'>I build clean, scalable, and pixel-perfect web experiences with React, Next.js, and TypeScript.</p>

                        <div className=' mt-5 flex flex-wrap gap-3 items-center'>
                            <a href="#work"><Button className=' p-5 text-md font-Open-sans bg-[#FF5232] cursor-pointer'>View My Work <ArrowUpRight/></Button></a>
                            <a href="/cv/Ahmed_Osama_CV.pdf" download="Ahmed_Osama_CV.pdf"><Button className=' p-5 text-md font-Open-sans bg-transparent text-black dark:text-foreground border-[1.5px] border-black dark:border-border hover:bg-transparent hover:scale-105 hover:border-[#FF5232] hover:text-[#FF5232] duration-300 cursor-pointer'>Download CV <Download/></Button></a>
                        </div>

                        <p className=' mt-5 text-[11px] font-Open-sans font-bold'>BASED IN EGYPT <span className=' mx-3'>|</span> AVAILABLE WORLDWIDE</p>
                    </div>

                    <div className="order-1 min-w-0 lg:order-2 lg:col-span-6">
                        <h3 className=' font-mono text-[15px] text-end flex justify-end items-center'>Dakahlia, Mansoura <span className=' ms-3 md:ms-10 flex items-center'>Available for Work<Dot size={30} className=' text-[#ff5232]'/></span> </h3>

                        <div className='mt-6 lg:mt-10 flex justify-center items-center'>
                            <div className='relative w-full max-w-[450px]'>
                                <div className="absolute -left-5 lg:-left-20 top-1/2 -z-10 -translate-y-1/2 w-40 h-40 lg:w-72 lg:h-72 rounded-full bg-[#ff5232] blur-[100px]"></div>
                                <div className="absolute -left-5 lg:-left-20 top-1/2 -z-10 -translate-y-1/2 w-40 h-40 lg:w-72 lg:h-72 rounded-full bg-[#ff5132bf] blur-[100px]"></div>
                                <div className="absolute -left-5 lg:-left-20 top-1/2 -z-10 -translate-y-1/2 w-40 h-40 lg:w-72 lg:h-72 rounded-full bg-[#ff51324f] blur-[100px]"></div>
                                <Image src={me} className='w-full h-auto aspect-[9/10] lg:h-[500px] object-cover object-top' loading='eager' width={450} height={500} alt='My Profile Image'></Image>
                                <span className=' absolute -top-3 -right-3 w-full h-full border-2 -z-10 border-[#ff5232]'></span>
                                <span className=' absolute -top-6 -right-6 w-full h-full border-2 -z-10 border-[#ff5232]'></span>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
    

    <section className=' border-y-1 my-10 border-black dark:border-border py-3'>
        <ul className=' px-3 md:px-10 flex flex-wrap gap-2 md:gap-5 justify-center items-center font-[family-name:var(--font-space-grotesk)] text-sm font-medium tracking-wide'>
            <li>React</li>
            <span><Dot size={30} className='text-[#ff5232]' /></span>
            <li>Next.Js</li>
            <span><Dot size={30} className='text-[#ff5232]' /></span>
            <li>TypeScript</li>
            <span><Dot size={30} className='text-[#ff5232]' /></span>
            <li>JavaScript</li>
            <span><Dot size={30} className='text-[#ff5232]' /></span>
            <li>Tailwind</li>
            <span><Dot size={30} className='text-[#ff5232]' /></span>
            <li>HTML5</li>
            <span><Dot size={30} className='text-[#ff5232]' /></span>
            <li>CSS3</li>
            <span><Dot size={30} className='text-[#ff5232]' /></span>
            <li>REST APIS</li>
            <span><Dot size={30} className='text-[#ff5232]' /></span>
            <li>Responsive Design</li>
        </ul>
    </section>
    </>
  )
}
