# Theme implementation change log

## Motion preference override

The theme transition now runs regardless of reduced-motion preference, as requested. Unsupported browsers still switch immediately. Reverse this patch before the refinement patch if rolling back.

```diff
--- a/src/components/ThemeToggle.tsx
+++ b/src/components/ThemeToggle.tsx
@@ -30,7 +30,7 @@
       });
     };
 
-    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
+    if (!document.startViewTransition) {
       apply();
       return;
     }
```

## Reference-video refinement

- Changed `src/components/ThemeToggle.tsx` and `src/app/globals.css` to animate a moving liquid contour from the toggle over 1800ms. The static PNG mask remains the fallback when CSS path clipping is unavailable.
- Created `src/lib/ink-reveal.ts` for the moving contour, rim openings and detached droplets. The effect remains bidirectional.
- Roll back this refinement first using the patch below. Then remove `src/lib/ink-reveal.ts` only if its SHA-256 is `d7e6def4db7751be7123c4166424c3d04edee4b372d381331edb1b0fe86ca4ee`. The earlier rollback patch below can then be used as described.

```diff
--- a/src/components/ThemeToggle.tsx
+++ b/src/components/ThemeToggle.tsx
@@ -5,6 +5,7 @@
 import { useSyncExternalStore } from "react";
 import { flushSync } from "react-dom";
 import { Button } from "./ui/button";
+import { inkContour } from "@/lib/ink-reveal";
 
 const subscribe = () => () => {};
 const clientSnapshot = () => true;
@@ -50,10 +51,18 @@
     root.style.setProperty("--ink-size", `${size}px`);
     root.style.setProperty("--ink-half-size", `${size / 2}px`);
     root.classList.add("ink-transition");
+    const flowing = CSS.supports("clip-path", 'path("M 0 0 L 1 0 L 1 1 Z")');
+    if (flowing) {
+      root.style.setProperty("--ink-clip", inkContour(x, y, radius, 0));
+      root.classList.add("ink-flow");
+    }
+    let frame = 0;
     transitioning = true;
 
     const cleanup = () => {
-      root.classList.remove("ink-transition");
+      if (frame) window.cancelAnimationFrame(frame);
+      root.classList.remove("ink-transition", "ink-flow");
+      root.style.removeProperty("--ink-clip");
       for (const name of ["--ink-x", "--ink-y", "--ink-size", "--ink-half-size"]) {
         root.style.removeProperty(name);
       }
@@ -62,7 +71,16 @@
 
     try {
       const transition = document.startViewTransition(apply);
-      void transition.ready.catch(() => {});
+      void transition.ready.then(() => {
+        if (!flowing) return;
+        const start = performance.now();
+        const advance = (now: number) => {
+          const progress = Math.min(1, (now - start) / 1800);
+          root.style.setProperty("--ink-clip", inkContour(x, y, radius, progress));
+          if (progress < 1) frame = window.requestAnimationFrame(advance);
+        };
+        frame = window.requestAnimationFrame(advance);
+      }, () => {});
       void transition.finished.then(cleanup, cleanup);
     } catch {
       cleanup();
--- a/src/app/globals.css
+++ b/src/app/globals.css
@@ -175,7 +175,7 @@
   mask-mode: alpha;
   -webkit-mask-repeat: no-repeat;
   mask-repeat: no-repeat;
-  animation: ink-reveal 1200ms cubic-bezier(0.22, 0.65, 0.22, 1) both;
+  animation: ink-reveal 1800ms cubic-bezier(0.22, 0.65, 0.22, 1) both;
 }
 
 @keyframes ink-reveal {
@@ -192,3 +192,15 @@
     mask-position: calc(var(--ink-x) - var(--ink-half-size)) calc(var(--ink-y) - var(--ink-half-size));
   }
 }
+
+html.ink-flow::view-transition-new(root) {
+  -webkit-mask-image: none;
+  mask-image: none;
+  clip-path: var(--ink-clip);
+  animation: ink-clock 1800ms linear both;
+}
+
+@keyframes ink-clock {
+  from { opacity: 1; }
+  to { opacity: 1; }
+}
```

## Changes

- Added `next-themes` 0.4.6 to `package.json` and `package-lock.json`.
- Created `src/components/ThemeProvider.tsx` for class-based light default and system detection disabled.
- Created `src/components/ThemeToggle.tsx` for the shared Moon/Sun button, persisted switching, viewport-origin ink transition, keyboard focus, and reduced-motion/unsupported-browser fallback.
- Created `public/ink-mask.png`, a 1024 × 1024 grayscale/alpha ink silhouette with an opaque center and transparent corners.
- Updated `src/app/layout.tsx` to wrap children in the provider, suppress the expected HTML class hydration warning, and use theme tokens for the body.
- Updated `src/app/globals.css` background and foreground to light `#F9F1E8` / `#0B0B0D` and dark `#141B2D` / `#F4F1EA`. Set accent to `#FF5232` and accent foreground to `#0B0B0D` in both themes. Added the 1200ms masked view transition and keyframes. Other variables are unchanged.
- Updated `src/components/common/Navbar.tsx` to use the shared toggle on desktop and mobile and adapt foreground, borders and mobile menu surface.
- Updated `HeroSection.tsx`, `WorkSection.tsx`, `MoreProjects.tsx`, `MyJourney.tsx`, `KindWords.tsx`, and `common/Footer.tsx` with dark variants for light-only text, borders or outlines where applicable. WorkSection also changes three invalid paragraph wrappers containing divs to divs to prevent the observed hydration failure.
- Updated `TechStack.tsx` for dark text/borders, progress tracks, code panel surround, and the 99% outline. The code editor background and token colors remain unchanged. Contact required no source change. No standalone Experience section was present.

## Rollback

The patch below records the implementation edits to existing files, reconstructed from the recorded changes. Extract the fenced patch into a temporary file and run `git apply --reverse --check <patch-file>`. If it passes, run `git apply --reverse <patch-file>`. If files changed since this implementation, review and reverse only matching hunks manually. Do not reset or restore whole files.

Afterward remove only the three created files listed below if their hashes still match. Remove this log when it is no longer needed. The lockfile patch removes the next-themes entry and root dependency. Run `npm install` to reconcile local node_modules if desired.

- `src/components/ThemeProvider.tsx` — SHA-256 `f412a34002c298cdf5a4b5b4731dd85bd81d5b1fb4e97820d85626f26dc30d8a`
- `src/components/ThemeToggle.tsx` — SHA-256 `0fb3b14ee6a9afe7b835b6b1d61a546ce1bccbec3df38d20f5aaa4b0cb9ce04b`
- `public/ink-mask.png` — SHA-256 `2aaac5352528f00ba7be5311e22adf7da0f285045f84ec3a638b702afdcbc102`

## Reverse patch

```diff
--- a/package.json
+++ b/package.json
@@ -14,6 +14,7 @@
     "lucide": "^1.94.0",
     "lucide-react": "^1.94.0",
     "next": "16.5.3",
+    "next-themes": "^0.4.6",
     "radix-ui": "^1.9.1",
     "react": "19.3.1",
     "react-dom": "19.3.1",
--- a/package-lock.json
+++ b/package-lock.json
@@ -13,6 +13,7 @@
         "lucide": "^1.94.0",
         "lucide-react": "^1.94.0",
         "next": "16.5.3",
+        "next-themes": "^0.4.6",
         "radix-ui": "^1.9.1",
         "react": "19.3.1",
         "react-dom": "19.3.1",
@@ -8496,6 +8497,16 @@
         "sass": {
           "optional": true
         }
+      }
+    },
+    "node_modules/next-themes": {
+      "version": "0.4.6",
+      "resolved": "https://registry.npmjs.org/next-themes/-/next-themes-0.4.6.tgz",
+      "integrity": "sha512-pZvgD5L0IEvX5/9GWyHMf3m8BKiVQwsCMHfoFosXtXBMnaS0ZnIJ9ST4b4NqLVKDEm8QBxoNNGNaBv2JNF6XNA==",
+      "license": "MIT",
+      "peerDependencies": {
+        "react": "^16.8 || ^17 || ^18 || ^19 || ^19.0.0-rc",
+        "react-dom": "^16.8 || ^17 || ^18 || ^19 || ^19.0.0-rc"
       }
     },
     "node_modules/node-exports-info": {
--- a/src/app/layout.tsx
+++ b/src/app/layout.tsx
@@ -1,5 +1,6 @@
 import type { Metadata } from "next";
 import "./globals.css";
+import { ThemeProvider } from "@/components/ThemeProvider";
 import { Anton, Archivo, Instrument_Serif, Inter, JetBrains_Mono, Open_Sans, Space_Grotesk } from "next/font/google";
 
 const HFont = Anton({
@@ -46,9 +47,10 @@
   return (
     <html
       lang="en"
+      suppressHydrationWarning
       className={`${HFont.variable} ${IFont.variable} ${Nfont.variable} ${SHfont.variable} ${OpenSans.variable} ${spaceGrotesk.variable} h-full antialiased`}
     >
-      <body className="min-h-full flex flex-col bg-[#F9F1E8]">{children}</body>
+      <body className="min-h-full flex flex-col bg-background text-foreground"><ThemeProvider>{children}</ThemeProvider></body>
     </html>
   );
 }
--- a/src/app/globals.css
+++ b/src/app/globals.css
@@ -77,8 +77,8 @@
 }
 
 :root {
-  --background: oklch(1 0 0);
-  --foreground: oklch(0.145 0 0);
+  --background: #F9F1E8;
+  --foreground: #0B0B0D;
   --card: oklch(1 0 0);
   --card-foreground: oklch(0.145 0 0);
   --popover: oklch(1 0 0);
@@ -89,8 +89,8 @@
   --secondary-foreground: oklch(0.21 0.006 285.885);
   --muted: oklch(0.97 0 0);
   --muted-foreground: oklch(0.556 0 0);
-  --accent: oklch(0.97 0 0);
-  --accent-foreground: oklch(0.205 0 0);
+  --accent: #FF5232;
+  --accent-foreground: #0B0B0D;
   --destructive: oklch(0.577 0.245 27.325);
   --border: oklch(0.922 0 0);
   --input: oklch(0.922 0 0);
@@ -112,8 +112,8 @@
 }
 
 .dark {
-  --background: oklch(0.145 0 0);
-  --foreground: oklch(0.985 0 0);
+  --background: #141B2D;
+  --foreground: #F4F1EA;
   --card: oklch(0.205 0 0);
   --card-foreground: oklch(0.985 0 0);
   --popover: oklch(0.205 0 0);
@@ -124,8 +124,8 @@
   --secondary-foreground: oklch(0.985 0 0);
   --muted: oklch(0.269 0 0);
   --muted-foreground: oklch(0.708 0 0);
-  --accent: oklch(0.269 0 0);
-  --accent-foreground: oklch(0.985 0 0);
+  --accent: #FF5232;
+  --accent-foreground: #0B0B0D;
   --destructive: oklch(0.704 0.191 22.216);
   --border: oklch(1 0 0 / 10%);
   --input: oklch(1 0 0 / 15%);
@@ -155,4 +155,40 @@
   html {
     @apply font-sans;
   }
-}
\ No newline at end of file
+}
+::view-transition-group(root),
+::view-transition-old(root),
+::view-transition-new(root) {
+  animation: none;
+}
+
+html.ink-transition::view-transition-old(root) {
+  mix-blend-mode: normal;
+  z-index: 1;
+}
+
+html.ink-transition::view-transition-new(root) {
+  mix-blend-mode: normal;
+  z-index: 2;
+  -webkit-mask-image: url("/ink-mask.png");
+  mask-image: url("/ink-mask.png");
+  mask-mode: alpha;
+  -webkit-mask-repeat: no-repeat;
+  mask-repeat: no-repeat;
+  animation: ink-reveal 1200ms cubic-bezier(0.22, 0.65, 0.22, 1) both;
+}
+
+@keyframes ink-reveal {
+  from {
+    -webkit-mask-size: 0px 0px;
+    mask-size: 0px 0px;
+    -webkit-mask-position: var(--ink-x) var(--ink-y);
+    mask-position: var(--ink-x) var(--ink-y);
+  }
+  to {
+    -webkit-mask-size: var(--ink-size) var(--ink-size);
+    mask-size: var(--ink-size) var(--ink-size);
+    -webkit-mask-position: calc(var(--ink-x) - var(--ink-half-size)) calc(var(--ink-y) - var(--ink-half-size));
+    mask-position: calc(var(--ink-x) - var(--ink-half-size)) calc(var(--ink-y) - var(--ink-half-size));
+  }
+}
--- a/src/components/common/Navbar.tsx
+++ b/src/components/common/Navbar.tsx
@@ -1,6 +1,7 @@
 "use client"
-import { CircleArrowRight, Menu, Moon, MoveUpRight, X } from "lucide-react";
+import { CircleArrowRight, Menu, MoveUpRight, X } from "lucide-react";
 import { Button } from "../ui/button";
+import { ThemeToggle } from "../ThemeToggle";
 import { useEffect, useState } from "react";
 
 
@@ -10,8 +11,12 @@
  const [sidebarState, setSidebarState] = useState(false)
 
  useEffect(() => {
-    const sections = ["work", "skills", "about", "contact"]
-      .map((id) => document.getElementById(id));
+    const sections = [
+      document.getElementById("work"),
+      document.getElementById("skills"),
+      document.getElementById("about"),
+      document.getElementById("contact"),
+    ];
     let frame = 0;
 
     const updateActive = () => {
@@ -64,7 +69,7 @@
         <nav className=' hidden lg:block py-5'>
             <div className="container flex items-center justify-between">
                 <div className="logo">
-                    <h2 className='font-Open-sans font-bold text-black text-4xl'>AO<span className='text-[#e23a1c]'>.</span></h2>
+                    <h2 className='font-Open-sans font-bold text-black dark:text-foreground text-4xl'>AO<span className='text-[#e23a1c]'>.</span></h2>
                 </div>
 
                 <ul className=' flex items-center gap-4'>
@@ -76,8 +81,8 @@
 
 
                 <div className=" flex items-center gap-4">
-                    <Button className=' bg-[#FF5232] p-2 rounded-full text-white cursor-pointer'><Moon/></Button>
-                    <a href="#contact"><Button className=" font-Open-sans bg-transparent border-[1.5px] border-black text-black font-semibold p-4 cursor-pointer hover:bg-transparent hover:scale-105 duration-300">Let's Talk <MoveUpRight className=" text-[#FF5232]"/></Button></a>
+                    <ThemeToggle />
+                    <a href="#contact"><Button className=" font-Open-sans bg-transparent border-[1.5px] border-black dark:border-border text-black dark:text-foreground font-semibold p-4 cursor-pointer hover:bg-transparent hover:scale-105 duration-300">Let's Talk <MoveUpRight className=" text-[#FF5232]"/></Button></a>
                 </div>
             </div>
         </nav>
@@ -86,26 +91,26 @@
         <nav className=" block lg:hidden py-5">
             <div className="container flex items-center justify-between">
                 <div className="logo">
-                    <h2 className='font-Open-sans font-bold text-black text-2xl'>AO<span className='text-[#e23a1c]'>.</span></h2>
+                    <h2 className='font-Open-sans font-bold text-black dark:text-foreground text-2xl'>AO<span className='text-[#e23a1c]'>.</span></h2>
                 </div>
                 <div className=" flex items-center gap-3">
-                    <Button className=' bg-[#FF5232] p-2 rounded-full text-white cursor-pointer'><Moon/></Button>
-                    <Button onClick={()=>handleSideBar(sidebarState)} className=" bg-transparent cursor-pointer text-black hover:bg-transparent"><Menu /></Button>
+                    <ThemeToggle />
+                    <Button onClick={()=>handleSideBar(sidebarState)} className=" bg-transparent cursor-pointer text-black dark:text-foreground hover:bg-transparent"><Menu /></Button>
                 </div>
             </div>
         </nav>
 
         {/* sidebar */}
-        <div className={`block lg:hidden sidebar absolute z-50 right-0 top-18 h-[calc(100dvh-4.5rem)] overflow-y-auto w-full bg-[#F7EFE9] duration-300 ${
+        <div className={`block lg:hidden sidebar absolute z-50 right-0 top-18 h-[calc(100dvh-4.5rem)] overflow-y-auto w-full bg-[#F7EFE9] dark:bg-background duration-300 ${
     sidebarState
       ? "translate-x-0"
       : "translate-x-[100%] pointer-events-none"
   }`}>
             <ul className=" flex flex-col gap-4 text-5xl">
-                <li className="border-t-2 border-[#e8e1db] pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#work" ? " active" : "")} href="#work"><sup className=" text-[15px] me-5">01</sup>Work <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
-                <li className="border-t-2 border-[#e8e1db] pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#skills" ? " active" : "")} href="#skills"><sup className=" text-[15px] me-5">02</sup>Skills <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
-                <li className="border-t-2 border-[#e8e1db] pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#about" ? " active" : "")} href="#about"><sup className=" text-[15px] me-5">03</sup>About <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
-                <li className="border-t-2 border-[#e8e1db] pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#contact" ? " active" : "")} href="#contact"><sup className=" text-[15px] me-5">04</sup>Contact <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
+                <li className="border-t-2 border-[#e8e1db] dark:border-border pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#work" ? " active" : "")} href="#work"><sup className=" text-[15px] me-5">01</sup>Work <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
+                <li className="border-t-2 border-[#e8e1db] dark:border-border pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#skills" ? " active" : "")} href="#skills"><sup className=" text-[15px] me-5">02</sup>Skills <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
+                <li className="border-t-2 border-[#e8e1db] dark:border-border pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#about" ? " active" : "")} href="#about"><sup className=" text-[15px] me-5">03</sup>About <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
+                <li className="border-t-2 border-[#e8e1db] dark:border-border pt-4 px-5"><a className={"font-Open-sans font-bold flex items-center group hover:text-[#FF5232] duration-200" + (hash === "#contact" ? " active" : "")} href="#contact"><sup className=" text-[15px] me-5">04</sup>Contact <CircleArrowRight size={25} className=" group-hover:-rotate-20 duration-200 ms-auto" /></a></li>
             </ul>
             <div className="container"><a href="#contact"><Button className=" w-full mt-10 py-6 font-Open-sans bg-[#FF5232] cursor-pointer rounded-md">Let's Talk <MoveUpRight/></Button></a></div>
             <a href="mailto:ahmed.oe.227@gmail.com" className=" text-center mt-5 block underline hover:text-[#FF5232] duration-200">ahmed.oe.227@gmail.com</a>
--- a/src/components/HeroSection.tsx
+++ b/src/components/HeroSection.tsx
@@ -24,7 +24,7 @@
 
                         <div className=' mt-5 flex flex-wrap gap-3 items-center'>
                             <a href="#work"><Button className=' p-5 text-md font-Open-sans bg-[#FF5232] cursor-pointer'>View My Work <ArrowUpRight/></Button></a>
-                            <a href="/cv/Ahmed_Osama_CV.pdf" download="Ahmed_Osama_CV.pdf"><Button className=' p-5 text-md font-Open-sans bg-transparent text-black border-[1.5px] border-black hover:bg-transparent hover:scale-105 hover:border-[#FF5232] hover:text-[#FF5232] duration-300 cursor-pointer'>Download CV <Download/></Button></a>
+                            <a href="/cv/Ahmed_Osama_CV.pdf" download="Ahmed_Osama_CV.pdf"><Button className=' p-5 text-md font-Open-sans bg-transparent text-black dark:text-foreground border-[1.5px] border-black dark:border-border hover:bg-transparent hover:scale-105 hover:border-[#FF5232] hover:text-[#FF5232] duration-300 cursor-pointer'>Download CV <Download/></Button></a>
                         </div>
 
                         <p className=' mt-5 text-[11px] font-Open-sans font-bold'>BASED IN EGYPT <span className=' mx-3'>|</span> AVAILABLE WORLDWIDE</p>
@@ -51,7 +51,7 @@
     </main>
     
 
-    <section className=' border-y-1 my-10 border-black py-3'>
+    <section className=' border-y-1 my-10 border-black dark:border-border py-3'>
         <ul className=' px-3 md:px-10 flex flex-wrap gap-2 md:gap-5 justify-center items-center font-[family-name:var(--font-space-grotesk)] text-sm font-medium tracking-wide'>
             <li>React</li>
             <span><Dot size={30} className='text-[#ff5232]' /></span>
--- a/src/components/WorkSection.tsx
+++ b/src/components/WorkSection.tsx
@@ -12,27 +12,27 @@
 
   return (
     <section id="work" >
-      <div className="container border-b-1 border-black pb-2">
+      <div className="container border-b-1 border-black dark:border-border pb-2">
         <h2 className=" text-xl mb-8 font-mono"><span className=" text-[#ff5232]">01</span> / Selected Work <span className=" text-[#ff5232]">ــ</span></h2>
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
           {/* Fixed Part */}
           <div className="min-w-0 lg:col-span-6">
-            <div onClick={() => setActiveProject("cinevo")} className="flex flex-wrap sm:flex-nowrap cursor-pointer border-b-1 border-black pb-4 mb-4 group">
+            <div onClick={() => setActiveProject("cinevo")} className="flex flex-wrap sm:flex-nowrap cursor-pointer border-b-1 border-black dark:border-border pb-4 mb-4 group">
               <p className=" text-[#ff5232] font-bold font-Open-sans text-2xl w-[15%] sm:w-[10%]">01</p>
               <h3 className="w-[85%] sm:w-[50%] font-display mt-3 text-4xl md:text-5xl group-hover:text-[#ff5232] duration-200">Cinevo <span className=" font-Open-sans text-[12px] mt-1 block">Movie, TV & Anime Discovery Platform</span></h3>
-              <p className=" w-full sm:w-auto text-[11px] mt-4 font-display tracking-wide font-light group-hover:text-[#ff5232] duration-200">Movie, TV & Anime Discovery Platform <span className="block mt-2 font-Open-sans font-bold">Next.js <span className=" font-black">.</span> TypeScript <span className=" font-black">.</span> TMDB API</span> <div className="flex flex-wrap gap-4 items-center mt-1"><a href="" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Github <ArrowUpRight size={12} /></a> <a href="" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Live Demo <ArrowUpRight size={12} /></a></div></p>
+              <div className=" w-full sm:w-auto text-[11px] mt-4 font-display tracking-wide font-light group-hover:text-[#ff5232] duration-200">Movie, TV & Anime Discovery Platform <span className="block mt-2 font-Open-sans font-bold">Next.js <span className=" font-black">.</span> TypeScript <span className=" font-black">.</span> TMDB API</span> <div className="flex flex-wrap gap-4 items-center mt-1"><a href="" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Github <ArrowUpRight size={12} /></a> <a href="" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Live Demo <ArrowUpRight size={12} /></a></div></div>
             </div>
 
-            <div onClick={() => setActiveProject("freshCart")} className="flex flex-wrap sm:flex-nowrap cursor-pointer border-b-1 border-black pb-4 mb-4 group">
+            <div onClick={() => setActiveProject("freshCart")} className="flex flex-wrap sm:flex-nowrap cursor-pointer border-b-1 border-black dark:border-border pb-4 mb-4 group">
               <p className=" text-[#ff5232] font-bold font-Open-sans text-2xl w-[15%] sm:w-[10%]">02</p>
               <h3 className="w-[85%] sm:w-[50%] font-display mt-3 text-4xl md:text-5xl group-hover:text-[#ff5232] duration-200">FreshCart <span className=" font-Open-sans text-[12px] mt-1 block">Modern E-Commerce Platform</span></h3>
-              <p className=" w-full sm:w-auto text-[11px] mt-4 font-display tracking-wide font-light group-hover:text-[#ff5232] duration-200">Modern E-Commerce Platform <span className="block mt-2 font-Open-sans font-bold">Next.js <span className=" font-black">.</span>TypeScript <span className=" font-black"> . </span>FreshCart API</span> <div className="flex flex-wrap gap-4 items-center mt-1"><a href="https://github.com/ahmed2272002/Fresh-Cart-Ecommerce" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Github <ArrowUpRight size={12} /></a> <a href="https://freshcartecommerce.vercel.app" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Live Demo <ArrowUpRight size={12} /></a></div></p>
+              <div className=" w-full sm:w-auto text-[11px] mt-4 font-display tracking-wide font-light group-hover:text-[#ff5232] duration-200">Modern E-Commerce Platform <span className="block mt-2 font-Open-sans font-bold">Next.js <span className=" font-black">.</span>TypeScript <span className=" font-black"> . </span>FreshCart API</span> <div className="flex flex-wrap gap-4 items-center mt-1"><a href="https://github.com/ahmed2272002/Fresh-Cart-Ecommerce" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Github <ArrowUpRight size={12} /></a> <a href="https://freshcartecommerce.vercel.app" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Live Demo <ArrowUpRight size={12} /></a></div></div>
             </div>
 
-            <div onClick={() => setActiveProject("routPost")} className="flex flex-wrap sm:flex-nowrap cursor-pointer border-b-1 border-black pb-4 mb-4 group">
+            <div onClick={() => setActiveProject("routPost")} className="flex flex-wrap sm:flex-nowrap cursor-pointer border-b-1 border-black dark:border-border pb-4 mb-4 group">
               <p className=" text-[#ff5232] font-bold font-Open-sans text-2xl w-[15%] sm:w-[10%]">03</p>
               <h3 className="w-[85%] sm:w-[50%] font-display mt-3 text-4xl md:text-5xl group-hover:text-[#ff5232] duration-200">RoutPost <span className=" font-Open-sans text-[12px] mt-1 block">Social Media Web Application</span></h3>
-              <p className=" w-full sm:w-auto text-[11px] mt-4 font-display tracking-wide font-light group-hover:text-[#ff5232] duration-200">Social Media Web Application <span className="block mt-2 font-Open-sans font-bold">React.js <span className=" font-black">.</span> TypeScript <span className=" font-black">.</span> RoutPost API</span> <div className="flex flex-wrap gap-4 items-center mt-1"><a href="https://github.com/ahmed2272002/Social-app" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Github <ArrowUpRight size={12} /></a> <a href="https://social-app-lyart-mu.vercel.app/feed" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Live Demo <ArrowUpRight size={12} /></a></div></p>
+              <div className=" w-full sm:w-auto text-[11px] mt-4 font-display tracking-wide font-light group-hover:text-[#ff5232] duration-200">Social Media Web Application <span className="block mt-2 font-Open-sans font-bold">React.js <span className=" font-black">.</span> TypeScript <span className=" font-black">.</span> RoutPost API</span> <div className="flex flex-wrap gap-4 items-center mt-1"><a href="https://github.com/ahmed2272002/Social-app" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Github <ArrowUpRight size={12} /></a> <a href="https://social-app-lyart-mu.vercel.app/feed" className="block font-Open-sans flex items-center gap-1 hover:underline w-fit">Live Demo <ArrowUpRight size={12} /></a></div></div>
             </div>
           </div>
 
--- a/src/components/MoreProjects.tsx
+++ b/src/components/MoreProjects.tsx
@@ -7,25 +7,25 @@
 export default function MoreProjects() {
   return (
     <section className='mt-10'>
-      <div className="container border-b-1 border-black pb-7 ">
+      <div className="container border-b-1 border-black dark:border-border pb-7 ">
         <h2 className=" text-xl mb-8 font-mono"><span className=" text-[#ff5232]">02</span> / More Projects <span className=" text-[#ff5232]">ــ</span></h2>
 
         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4 my-4">
-          <div className="xl:col-span-4 border-2 border-[#DDD4CA] p-3 rounded-md hover:scale-105 cursor-pointer duration-300">
+          <div className="xl:col-span-4 border-2 border-[#DDD4CA] dark:border-border p-3 rounded-md hover:scale-105 cursor-pointer duration-300">
             <Image src={NutriPlan} className='w-full object-cover rounded-md' width={300} height={300} alt='NutriPlan'/>
             <h2 className=' mt-2 font-Open-sans font-bold'>NutriPlan</h2>
             <p className=' font-sans text-[13px] my-2'>A nutrition app for discovering healthy recipes, scanning products, and tracking protein, carbs, and calories in every meal.</p>
             <p className=' font-Open-sans flex flex-wrap items-center gap-2 text-[12px]'>React js <span>.</span> JavaScript <span>.</span> Tailwind <span>.</span> <a href='https://ahmed2272002.github.io/Ahmed-Osama-Man-Thu-7-30---10-30---01128957920---EXAM-2/' className=' group hover:text-[#ff5232] duration-300'>Preview <ArrowUpRight className=' inline group-hover:rotate-45 duration-300' size={15} /></a></p>
           </div>
 
-          <div className="xl:col-span-4 border-2 border-[#DDD4CA] p-3 rounded-md hover:scale-105 cursor-pointer duration-300">
+          <div className="xl:col-span-4 border-2 border-[#DDD4CA] dark:border-border p-3 rounded-md hover:scale-105 cursor-pointer duration-300">
             <Image src={Portfolio} className='w-full object-cover rounded-md' width={300} height={300} alt='Portfolio'/>
             <h2 className=' mt-2 font-Open-sans font-bold'>Portfolio</h2>
             <p className=' font-sans text-[13px] my-2'>A dark Arabic RTL portfolio for a frontend developer, showcasing his work, experience, and skills with a theme toggle.</p>
             <p className=' font-Open-sans flex flex-wrap items-center gap-2 text-[12px]'>HTML5 <span>.</span> CSS3 <span>.</span> JavaScript <span>.</span> Tailwind <span>.</span> <a href='https://ahmed2272002.github.io/Ahmed-Osama-Man-Thu-7-30---10-30-Assignment-10---01128957920/' className=' group hover:text-[#ff5232] duration-300'>Preview <ArrowUpRight className=' inline group-hover:rotate-45 duration-300' size={15} /></a></p>
           </div>
 
-          <div className="xl:col-span-4 border-2 border-[#DDD4CA] p-3 rounded-md hover:scale-105 cursor-pointer duration-300">
+          <div className="xl:col-span-4 border-2 border-[#DDD4CA] dark:border-border p-3 rounded-md hover:scale-105 cursor-pointer duration-300">
             <Image src={Clarity} className='w-full object-cover rounded-md' width={300} height={300} alt='Clarity'/>
             <h2 className=' mt-2 font-Open-sans font-bold'>Clarity</h2>
             <p className=' font-sans text-[13px] my-2'>A landing page for a digital agency showcasing its web and mobile services, technology, and client testimonials.</p>
--- a/src/components/TechStack.tsx
+++ b/src/components/TechStack.tsx
@@ -10,13 +10,13 @@
             <span className=" text-[#ff5232]">ــ</span>
           </h2>
 
-          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-8 border-b-1 border-black pb-10">
+          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-8 border-b-1 border-black dark:border-border pb-10">
             <div className="min-w-0 xl:col-span-4 space-y-3">
               <div className=" flex items-center justify-between gap-3">
                 <h3 className=" font-Open-sans font-bold w-[35%] xl:w-[30%]">
                   HTML5/CSS3
                 </h3>
-                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 h-[10px] rounded-2xl">
+                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 dark:bg-slate-700 h-[10px] rounded-2xl">
                   {" "}
                   <span className=" w-full h-full bg-[#ff5232] block rounded-2xl"></span>
                 </span>
@@ -27,7 +27,7 @@
 
               <div className=" flex items-center justify-between gap-3">
                 <h3 className=" font-Open-sans font-bold w-[35%] xl:w-[30%]">Bootstrap</h3>
-                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 h-[10px] rounded-2xl">
+                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 dark:bg-slate-700 h-[10px] rounded-2xl">
                   {" "}
                   <span className=" w-[96%] h-full bg-[#ff5232] block rounded-2xl"></span>
                 </span>
@@ -38,7 +38,7 @@
                 <h3 className=" font-Open-sans font-bold w-[35%] xl:w-[30%]">
                   JavaScript
                 </h3>
-                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 h-[10px] rounded-2xl">
+                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 dark:bg-slate-700 h-[10px] rounded-2xl">
                   {" "}
                   <span className=" w-[94%] h-full bg-[#ff5232] block rounded-2xl"></span>
                 </span>
@@ -47,7 +47,7 @@
 
               <div className=" flex items-center justify-between gap-3">
                 <h3 className=" font-Open-sans font-bold w-[35%] xl:w-[30%]">Tailwind</h3>
-                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 h-[10px] rounded-2xl">
+                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 dark:bg-slate-700 h-[10px] rounded-2xl">
                   {" "}
                   <span className=" w-[98%] h-full bg-[#ff5232] block rounded-2xl"></span>
                 </span>
@@ -58,7 +58,7 @@
                 <h3 className=" font-Open-sans font-bold w-[35%] xl:w-[30%]">
                   TypeScript
                 </h3>
-                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 h-[10px] rounded-2xl">
+                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 dark:bg-slate-700 h-[10px] rounded-2xl">
                   {" "}
                   <span className=" w-[93%] h-full bg-[#ff5232] block rounded-2xl"></span>
                 </span>
@@ -67,7 +67,7 @@
 
               <div className=" flex items-center justify-between gap-3">
                 <h3 className=" font-Open-sans font-bold w-[35%] xl:w-[30%]">React js</h3>
-                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 h-[10px] rounded-2xl">
+                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 dark:bg-slate-700 h-[10px] rounded-2xl">
                   {" "}
                   <span className=" w-[95%] h-full bg-[#ff5232] block rounded-2xl"></span>
                 </span>
@@ -76,7 +76,7 @@
 
               <div className=" flex items-center justify-between gap-3">
                 <h3 className=" font-Open-sans font-bold w-[35%] xl:w-[30%]">Next js</h3>
-                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 h-[10px] rounded-2xl">
+                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 dark:bg-slate-700 h-[10px] rounded-2xl">
                   {" "}
                   <span className=" w-[97%] h-full bg-[#ff5232] block rounded-2xl"></span>
                 </span>
@@ -85,7 +85,7 @@
 
               <div className=" flex items-center justify-between gap-3">
                 <h3 className=" font-Open-sans font-bold w-[35%] xl:w-[30%]">REST APIs</h3>
-                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 h-[10px] rounded-2xl">
+                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 dark:bg-slate-700 h-[10px] rounded-2xl">
                   {" "}
                   <span className=" w-[99%] h-full bg-[#ff5232] block rounded-2xl"></span>
                 </span>
@@ -94,7 +94,7 @@
 
               <div className=" flex items-center justify-between gap-3">
                 <h3 className=" font-Open-sans font-bold w-[35%] xl:w-[30%]">Response</h3>
-                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 h-[10px] rounded-2xl">
+                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 dark:bg-slate-700 h-[10px] rounded-2xl">
                   {" "}
                   <span className=" w-[100%] h-full bg-[#ff5232] block rounded-2xl"></span>
                 </span>
@@ -107,7 +107,7 @@
                 <h3 className=" font-Open-sans font-bold w-[35%] xl:w-[30%]">
                   Git / GitHub
                 </h3>
-                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 h-[10px] rounded-2xl">
+                <span className=" flex-1 min-w-0 xl:flex-none xl:w-[60%] bg-gray-300 dark:bg-slate-700 h-[10px] rounded-2xl">
                   {" "}
                   <span className=" w-[100%] h-full bg-[#ff5232] block rounded-2xl"></span>
                 </span>
@@ -118,16 +118,16 @@
             </div>
 
             <div className="min-w-0 xl:col-span-4">
-              <div className="overflow-hidden rounded-xl border border-[#b9a99c] bg-[#fffaf4] shadow-[0_5px_20px_rgba(0,0,0,0.06)]">
+              <div className="overflow-hidden rounded-xl border border-[#b9a99c] dark:border-border bg-[#fffaf4] dark:bg-[#20293B] shadow-[0_5px_20px_rgba(0,0,0,0.06)]">
                 {/* Header */}
-                <div className="flex items-center justify-between border-b border-gray-200 px-3 py-2">
+                <div className="flex items-center justify-between border-b border-gray-200 dark:border-border px-3 py-2">
                   <div className="flex items-center gap-2">
                     <span className="h-2 w-2 rounded-full bg-[#ff5232]" />
                     <span className="font-mono text-xs font-bold">
                       Code Editor
                     </span>
                   </div>
-                  <span className="font-mono text-[10px] text-gray-500">
+                  <span className="font-mono text-[10px] text-gray-500 dark:text-muted-foreground">
                     React.jsx
                   </span>
                 </div>
@@ -245,8 +245,8 @@
                 </div>
 
                 {/* Footer */}
-                <div className="flex items-center justify-between border-t border-gray-200 px-3 py-2">
-                  <span className="text-[10px] font-medium text-gray-500">
+                <div className="flex items-center justify-between border-t border-gray-200 dark:border-border px-3 py-2">
+                  <span className="text-[10px] font-medium text-gray-500 dark:text-muted-foreground">
                     Clean Code. Better Experience.
                   </span>
                   <span className="font-mono text-[10px] text-[#ff5232]">
@@ -257,27 +257,27 @@
             </div>
 
             <div className="md:col-span-2 xl:col-span-4 flex justify-center items-center h-full">
-              <span className="inline-block origin-center scale-y-[1.2] scale-x-[1.1] md:scale-y-[2] md:scale-x-[1.4] font-display text-6xl sm:text-[8rem] leading-none text-transparent [-webkit-text-stroke:2px_#CFC7C1]">
+              <span className="inline-block origin-center scale-y-[1.2] scale-x-[1.1] md:scale-y-[2] md:scale-x-[1.4] font-display text-6xl sm:text-[8rem] leading-none text-transparent [-webkit-text-stroke:2px_#CFC7C1] dark:[-webkit-text-stroke:2px_#657087]">
                 99%
               </span>
             </div>
           </div>
         
-          <div className="grid grid-cols-2 md:grid-cols-12 mt-5 border-b-1 border-black pb-4">
-            <div className="md:col-span-3 border-e-1 border-black">
-                <h4 className=" text-2xl font-mono font-bold text-center text-[#ff5232]">+3 <span className=" mt-2 block font-light text-sm text-black">Years experience</span></h4>
-            </div>
-
-            <div className="md:col-span-3 border-e-1 border-black">
-                <h4 className=" text-2xl font-mono font-bold text-center text-[#ff5232]">+10 <span className=" mt-2 block font-light text-sm text-black">Projects delivered</span></h4>
-            </div>
-
-            <div className="md:col-span-3 border-e-1 border-black">
-                <h4 className=" text-2xl font-mono font-bold text-center text-[#ff5232]">99% <span className=" mt-2 block font-light text-sm text-black">Design fidelity</span></h4>
+          <div className="grid grid-cols-2 md:grid-cols-12 mt-5 border-b-1 border-black dark:border-border pb-4">
+            <div className="md:col-span-3 border-e-1 border-black dark:border-border">
+                <h4 className=" text-2xl font-mono font-bold text-center text-[#ff5232]">+3 <span className=" mt-2 block font-light text-sm text-black dark:text-foreground">Years experience</span></h4>
+            </div>
+
+            <div className="md:col-span-3 border-e-1 border-black dark:border-border">
+                <h4 className=" text-2xl font-mono font-bold text-center text-[#ff5232]">+10 <span className=" mt-2 block font-light text-sm text-black dark:text-foreground">Projects delivered</span></h4>
+            </div>
+
+            <div className="md:col-span-3 border-e-1 border-black dark:border-border">
+                <h4 className=" text-2xl font-mono font-bold text-center text-[#ff5232]">99% <span className=" mt-2 block font-light text-sm text-black dark:text-foreground">Design fidelity</span></h4>
             </div>
 
             <div className="md:col-span-3">
-                <h4 className=" text-2xl font-mono font-bold text-center text-[#ff5232]">Fully <span className=" mt-2 block font-light text-sm text-black">Responsive</span></h4>
+                <h4 className=" text-2xl font-mono font-bold text-center text-[#ff5232]">Fully <span className=" mt-2 block font-light text-sm text-black dark:text-foreground">Responsive</span></h4>
             </div>
           </div>
         
--- a/src/components/MyJourney.tsx
+++ b/src/components/MyJourney.tsx
@@ -42,10 +42,10 @@
             <p className="w-[65%] min-[1800px]:w-[50%] text-4xl sm:text-6xl lg:text-8xl font-display leading-tight lg:leading-[98px] relative after:absolute after:w-20 after:h-2 after:bg-[#ff5232] after:-bottom-3 after:left-0  after:rounded-2xl ">
               My Journey as{" "}
               <span className=" block text-[#ff5232]">
-                <span className=" text-black">a</span> Developer.
+                <span className=" text-black dark:text-foreground">a</span> Developer.
               </span>
             </p>
-            <p className=" text-5xl md:text-7xl lg:text-[8rem] scale-x-[1.2] scale-y-[1.2] lg:scale-x-[2.8] lg:scale-y-[2.3] lg:me-[1.1em] font-Open-sans font-bold text-transparent [-webkit-text-stroke:1.5px_#B8AA9A]">
+            <p className=" text-5xl md:text-7xl lg:text-[8rem] scale-x-[1.2] scale-y-[1.2] lg:scale-x-[2.8] lg:scale-y-[2.3] lg:me-[1.1em] font-Open-sans font-bold text-transparent [-webkit-text-stroke:1.5px_#B8AA9A] dark:[-webkit-text-stroke:1.5px_#657087]">
               04
             </p>
           </div>
@@ -70,13 +70,13 @@
                       key={step.number}
                       className={`relative grid grid-cols-[45px_1fr] md:grid-cols-[90px_125px_1fr] gap-x-3 md:gap-x-4 items-start ${
                         index !== journeySteps.length - 1
-                          ? "border-b border-[#CFC4B8] pb-7 mb-7"
+                          ? "border-b border-[#CFC4B8] dark:border-border pb-7 mb-7"
                           : ""
                       }`}
                     >
                       {/* Timeline Number and Marker */}
                       <div className="relative flex items-start justify-center">
-                        <span className="absolute top-2 left-[7px] md:left-[8px] z-10 w-[15px] h-[15px] rounded-full border-[4px] border-[#FF5C47] bg-[#F7F2EA]" />
+                        <span className="absolute top-2 left-[7px] md:left-[8px] z-10 w-[15px] h-[15px] rounded-full border-[4px] border-[#FF5C47] bg-[#F7F2EA] dark:bg-background" />
 
                         <span className="ml-10 md:ml-8 md:mt-0 text-4xl md:text-5xl font-bold tracking-tight text-[#FF5C47]">
                           {step.number}
@@ -88,7 +88,7 @@
                         <Icon
                           size={53}
                           strokeWidth={1.5}
-                          className="text-[#141B2D]"
+                          className="text-[#141B2D] dark:text-foreground"
                         />
 
                         <span className="absolute bottom-2 w-12 h-[4px] rounded-full bg-[#FF5C47]" />
@@ -106,11 +106,11 @@
                           <span className="w-8 h-[3px] bg-[#FF5C47]" />
                         </div>
 
-                        <h3 className="text-xl md:text-2xl font-bold text-[#141414] tracking-tight mb-2">
+                        <h3 className="text-xl md:text-2xl font-bold text-[#141414] dark:text-foreground tracking-tight mb-2">
                           {step.title}
                         </h3>
 
-                        <p className="text-sm md:text-base leading-relaxed text-[#292929] max-w-2xl">
+                        <p className="text-sm md:text-base leading-relaxed text-[#292929] dark:text-foreground max-w-2xl">
                           {step.description}
                         </p>
 
@@ -119,7 +119,7 @@
                           {step.technologies.map((tech) => (
                             <span
                               key={tech}
-                              className="px-3 py-1.5 text-xs md:text-sm font-medium text-[#242424] border border-[#77716B] rounded-full transition-all duration-300 hover:border-[#FF5C47] hover:text-[#FF5C47]"
+                              className="px-3 py-1.5 text-xs md:text-sm font-medium text-[#242424] dark:text-foreground border border-[#77716B] dark:border-border rounded-full transition-all duration-300 hover:border-[#FF5C47] hover:text-[#FF5C47]"
                             >
                               {tech}
                             </span>
--- a/src/components/KindWords.tsx
+++ b/src/components/KindWords.tsx
@@ -14,11 +14,11 @@
             <p className="w-[65%] min-[1800px]:w-[50%] text-4xl sm:text-6xl lg:text-8xl font-display leading-tight lg:leading-[98px] relative after:absolute after:w-20 after:h-2 after:bg-[#ff5232] after:-bottom-3 after:left-0  after:rounded-2xl ">
               What People{" "}
               <span className=" block text-[#ff5232]">
-                Say <span className=' text-black'>About Me.</span>
+                Say <span className=' text-black dark:text-foreground'>About Me.</span>
               </span>
               
             </p>
-            <p className=" text-5xl md:text-7xl lg:text-[8rem] scale-x-[1.2] scale-y-[1.2] lg:scale-x-[2.8] lg:scale-y-[2.3] lg:me-[1.1em] font-Open-sans font-bold text-transparent [-webkit-text-stroke:1.5px_#B8AA9A]">
+            <p className=" text-5xl md:text-7xl lg:text-[8rem] scale-x-[1.2] scale-y-[1.2] lg:scale-x-[2.8] lg:scale-y-[2.3] lg:me-[1.1em] font-Open-sans font-bold text-transparent [-webkit-text-stroke:1.5px_#B8AA9A] dark:[-webkit-text-stroke:1.5px_#657087]">
               05
             </p>
           </div>
@@ -28,17 +28,17 @@
 
 
           <div className="flex flex-wrap items-center gap-5">
-            <div className="w-full md:w-[calc(50%-0.625rem)] xl:w-[31%] border border-[#e2d3c6] rounded-xl p-3 min-h-[180px]">
+            <div className="w-full md:w-[calc(50%-0.625rem)] xl:w-[31%] border border-[#e2d3c6] dark:border-border rounded-xl p-3 min-h-[180px]">
                 <span className=' block'><Quote color='#ff5232' fill='#ff5232' className=' rotate-180' size={30} /></span>
                 <p className=' font-Open-sans my-3 text-md'>&ldquo; Ahmed is an exceptional frontend developer. His attention to detail, clean code, and problem-solving skills are truly impressive.&rdquo;</p>
             </div>
 
-            <div className="w-full md:w-[calc(50%-0.625rem)] xl:w-[31%] border border-[#e2d3c6] rounded-xl p-3 min-h-[180px]">
+            <div className="w-full md:w-[calc(50%-0.625rem)] xl:w-[31%] border border-[#e2d3c6] dark:border-border rounded-xl p-3 min-h-[180px]">
                 <span className=' block'><Quote color='#ff5232' fill='#ff5232' className=' rotate-180' size={30} /></span>
                 <p className=' font-Open-sans my-3 text-md'>&ldquo;Working with Ahmed was a great experience. His design sense and technical precision made the entire process seamless.&rdquo;</p>
             </div>
 
-            <div className="w-full md:w-[calc(50%-0.625rem)] xl:w-[31%] border border-[#e2d3c6] rounded-xl p-3 min-h-[180px]">
+            <div className="w-full md:w-[calc(50%-0.625rem)] xl:w-[31%] border border-[#e2d3c6] dark:border-border rounded-xl p-3 min-h-[180px]">
                 <span className=' block'><Quote color='#ff5232' fill='#ff5232' className=' rotate-180' size={30} /></span>
                 <p className=' font-Open-sans my-3 text-md'>&ldquo;Ahmed consistently delivered high-quality work, combining creativity, performance, and professionalism.&rdquo;</p>
             </div>
--- a/src/components/common/Footer.tsx
+++ b/src/components/common/Footer.tsx
@@ -4,14 +4,14 @@
 export default function Footer() {
   return (
     <footer className='mt-10 overflow-hidden'>
-      <div className="container w-full border-t border-[#d0beae]">
+      <div className="container w-full border-t border-[#d0beae] dark:border-border">
         <div className="body w-full">
 
-          <h2 className='uppercase w-full text-center whitespace-nowrap text-[clamp(2rem,11.5vw,10rem)] font-bold font-Open-sans text-transparent [-webkit-text-stroke:1.5px_#b8aa9a]'>
+          <h2 className='uppercase w-full text-center whitespace-nowrap text-[clamp(2rem,11.5vw,10rem)] font-bold font-Open-sans text-transparent [-webkit-text-stroke:1.5px_#b8aa9a] dark:[-webkit-text-stroke:1.5px_#657087]'>
             ahmed osama
           </h2>
 
-          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 border-t border-[#d0beae] py-4 text-xs font-Open-sans uppercase tracking-wider text-[#8f8174]">
+          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 border-t border-[#d0beae] dark:border-border py-4 text-xs font-Open-sans uppercase tracking-wider text-[#8f8174] dark:text-muted-foreground">
 
             <p>
               © 2026 AHMED OSAMA. ALL RIGHTS RESERVED.
```
