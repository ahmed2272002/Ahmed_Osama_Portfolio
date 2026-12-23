"use client";

import { Atom, Rocket, Sparkle, Sprout } from "lucide-react";

export default function MyJourney() {
  const journeySteps = [
    {
      number: "01",
      title: "Frontend Development Foundations",
      description:
        "Started my journey with the fundamentals of web development, including HTML, CSS, and JavaScript, building responsive and interactive websites.",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      icon: Sprout,
    },
    {
      number: "02",
      title: "Modern Frontend Development",
      description:
        "Advanced my skills with React, Next.js, and TypeScript, focusing on modern tools and best practices for building scalable applications.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      icon: Atom,
    },
    {
      number: "03",
      title: "Building Complete Web Applications",
      description:
        "Applied my knowledge to develop real-world projects like Cinevo, FreshCart, and Route Posts, delivering polished and user-focused experiences.",
      technologies: ["Web Applications", "API Integration", "Performance"],
      icon: Rocket,
    },
  ];

  return (
    <section className=" mt-20" >
      <div className="container">
        <div className="body">
          <h2 className=" text-xl mb-8 font-mono">
            <span className=" text-[#ff5232]">04</span> / My Journey
          </h2>

          <div className=" flex items-center justify-between gap-4 md:gap-12 min-[1800px]:gap-70">
            <p className="w-[65%] min-[1800px]:w-[50%] text-4xl sm:text-6xl lg:text-8xl font-display leading-tight lg:leading-[98px] relative after:absolute after:w-20 after:h-2 after:bg-[#ff5232] after:-bottom-3 after:left-0  after:rounded-2xl ">
              My Journey as{" "}
              <span className=" block text-[#ff5232]">
                <span className=" text-black dark:text-foreground">a</span> Developer.
              </span>
            </p>
            <p className=" text-5xl md:text-7xl lg:text-[8rem] scale-x-[1.2] scale-y-[1.2] lg:scale-x-[2.8] lg:scale-y-[2.3] lg:me-[1.1em] font-Open-sans font-bold text-transparent [-webkit-text-stroke:1.5px_#B8AA9A] dark:[-webkit-text-stroke:1.5px_#657087]">
              04
            </p>
          </div>
          <p className="my-8 font-Open-sans text-md w-full md:w-[60%] xl:w-[40%]">
            A continuous journey of learning, building , and growing in the
            world of frontend development.
          </p>

          {/* Journey */}
          <div className="relative w-full overflow-hidden">
            {/* Journey Timeline */}
            <div className="relative max-w-6xl">
              {/* Vertical Timeline Line */}
              <div className="absolute left-[14px] md:left-[15px] top-4 bottom-8 w-[1.5px] bg-[#FF5C47]" />

              <div className="space-y-0">
                {journeySteps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.number}
                      className={`relative grid grid-cols-[45px_1fr] md:grid-cols-[90px_125px_1fr] gap-x-3 md:gap-x-4 items-start ${
                        index !== journeySteps.length - 1
                          ? "border-b border-[#CFC4B8] dark:border-border pb-7 mb-7"
                          : ""
                      }`}
                    >
                      {/* Timeline Number and Marker */}
                      <div className="relative flex items-start justify-center">
                        <span className="absolute top-2 left-[7px] md:left-[8px] z-10 w-[15px] h-[15px] rounded-full border-[4px] border-[#FF5C47] bg-[#F7F2EA] dark:bg-background" />

                        <span className="ml-10 md:ml-8 md:mt-0 text-4xl md:text-5xl font-bold tracking-tight text-[#FF5C47]">
                          {step.number}
                        </span>
                      </div>

                      {/* Icon Box */}
                      <div className="hidden md:flex w-[125px] h-[115px] rounded-2xl border border-[#FF9A7E] items-center justify-center relative">
                        <Icon
                          size={53}
                          strokeWidth={1.5}
                          className="text-[#141B2D] dark:text-foreground"
                        />

                        <span className="absolute bottom-2 w-12 h-[4px] rounded-full bg-[#FF5C47]" />
                      </div>

                      {/* Content */}
                      <div className="col-start-2 md:col-start-3 md:pl-1">
                        {/* Mobile Icon */}
                        <div className="flex md:hidden items-center gap-2 mb-3">
                          <Icon
                            size={22}
                            strokeWidth={1.7}
                            className="text-[#FF5C47]"
                          />
                          <span className="w-8 h-[3px] bg-[#FF5C47]" />
                        </div>

                        <h3 className="text-xl md:text-2xl font-bold text-[#141414] dark:text-foreground tracking-tight mb-2">
                          {step.title}
                        </h3>

                        <p className="text-sm md:text-base leading-relaxed text-[#292929] dark:text-foreground max-w-2xl">
                          {step.description}
                        </p>

                        {/* Technology Tags */}
                        <div className="flex flex-wrap gap-2 md:gap-3 mt-5">
                          {step.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1.5 text-xs md:text-sm font-medium text-[#242424] dark:text-foreground border border-[#77716B] dark:border-border rounded-full transition-all duration-300 hover:border-[#FF5C47] hover:text-[#FF5C47]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        
        
          <p className="font-Open-sans text-md mt-8 uppercase"><span className=" text-[#ff5232] me-5">ــــــ</span> Keep Learning, Keep Building</p>
          <h3 className=" mt-3 font-accent font-black tracking-[5px] text-2xl md:text-4xl flex flex-wrap items-center">Always striving to be a <span className=" text-[#ff5232]"> better developer.</span> <Sparkle size={36} fill="#ff5232" color="#ff5232" className="ms-auto"/></h3>
        </div>
      </div>
    </section>
  );
}
