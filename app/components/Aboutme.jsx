"use client"

import Image from "next/image"

export default function AboutMe() {
  return (
    <section className="bg-[#0a0a0a] px-6 py-16 text-white md:px-16 md:py-24">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* Image Section */}
        <div className="pointer-events-none relative z-0 col-span-1 flex aspect-square w-full max-h-[30rem] items-center overflow-clip rounded-md lg:col-span-5 lg:items-end">
          <Image
            alt="Just an Image."
            width={1536}
            height={2040}
            className="h-full w-full object-cover object-center"
            src="/placeholder.png"
            priority
          />
        </div>

        {/* Content Section */}
        <div className="col-span-1 flex flex-col gap-8 lg:col-span-7 lg:gap-12">
          {/* Main Heading */}
          <div className="relative w-full max-w-[80ch] text-balance">
            <h2 className="text-3xl font-medium leading-snug text-gray-300 md:text-2xl lg:text-3xl">
              I'm a software engineer driven by a passion for turning ideas into clean, intuitive digital experiences.
            </h2>
          </div>

          {/* About Me Text */}
          <div className="flex flex-col gap-4 lg:flex-row lg:gap-8">
            <span className="font-mono text-sm font-medium uppercase tracking-wider text-[#A29E9A]">
              (About Me)
            </span>

            <div className="flex w-full max-w-[38ch] flex-col gap-y-4 text-balance text-[length:var(--text-base)] font-medium leading-base text-[#A29E9A]">
              <p className="">
                I am a passionate Software Engineer with a knack for building full-stack web applications using modern
                technologies like Next.js and Tailwind CSS. My journey in tech began with a curiosity for solving
                real-world problems through innovative solutions, which evolved into a love for crafting user-centric
                digital experiences.
              </p>

              <p className="">
                Beyond coding, I thrive in collaborative environments and enjoy tackling challenging problems with
                creative solutions. I aim to contribute to impactful projects that make a difference in users' lives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
