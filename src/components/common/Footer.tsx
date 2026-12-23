
import React from 'react'

export default function Footer() {
  return (
    <footer className='mt-10 overflow-hidden'>
      <div className="container w-full border-t border-[#d0beae] dark:border-border">
        <div className="body w-full">

          <h2 className='uppercase w-full text-center whitespace-nowrap text-[clamp(2rem,11.5vw,10rem)] font-bold font-Open-sans text-transparent [-webkit-text-stroke:1.5px_#b8aa9a] dark:[-webkit-text-stroke:1.5px_#657087]'>
            ahmed osama
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 border-t border-[#d0beae] dark:border-border py-4 text-xs font-Open-sans uppercase tracking-wider text-[#8f8174] dark:text-muted-foreground">

            <p>
              © 2026 AHMED OSAMA. ALL RIGHTS RESERVED.
            </p>

            <p className="text-center sm:text-right">
              Designed & Developed with Purpose.
            </p>

          </div>

        </div>
      </div>
    </footer>
  )
}
