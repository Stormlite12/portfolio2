"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

export default function Hero() {
  const bioTextRef = useRef(null);
  const buttonContainerRef = useRef(null);
  const nameTextRef = useRef(null);

  useEffect(() => {
    let split, animation, nameSplit, nameAnimation;

    const setup = () => {
      // Animate name first - slower
      if (nameTextRef.current) {
        nameSplit && nameSplit.revert();
        nameAnimation && nameAnimation.revert();
        
        nameSplit = new SplitText(nameTextRef.current, { type: "chars" });
        
        nameAnimation = gsap.from(nameSplit.chars, {
          x: 100,
          opacity: 0,
          duration: 1.2,
          ease: "power4",
          stagger: 0.08,
          delay: 0.3
        });
      }

      if (bioTextRef.current) {
        split && split.revert();
        animation && animation.revert();
        
        split = new SplitText(bioTextRef.current, { type: "chars,words,lines" });
        
        animation = gsap.from(split.lines, {
          rotationX: -100,
          transformOrigin: "50% 50% -160px",
          opacity: 0,
          duration: 1.2,
          ease: "power3",
          stagger: 0.35,
          delay: 1.5
        });
      }

      // Calculate when the paragraph animation finishes
      const paragraphAnimationDuration = 1.5 + (1.2 + (split?.lines?.length || 0) * 0.35);

      if (buttonContainerRef.current) {
        // Animate button container to visible
        gsap.to(buttonContainerRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: paragraphAnimationDuration
        });
      }
    };

    setup();
    window.addEventListener("resize", setup);

    return () => {
      window.removeEventListener("resize", setup);
      split && split.revert();
      animation && animation.revert();
      nameSplit && nameSplit.revert();
      nameAnimation && nameAnimation.revert();
    };
  }, []);

  return (
    <section className="relative flex min-h-screen w-full items-end bg-[#f1f0ed] p-4 text-[#1a1a1a] md:p-8">
      
      {/* Main Container */}
      <div className="relative flex w-full flex-col gap-y-[var(--space-lg)]">
        
        {/* H1: Responsive Text */}
        <h1 className="overflow-hidden text-[length:var(--text-h1)] leading-none">
          
         {/* Desktop: HTML Text "SIDDARTHA DATTA" */}
         <div className="hidden md:block text-center">
           <span 
             ref={nameTextRef}
             className="font-bold tracking-tight text-[175px]"
             style={{ fontFamily: "Inter, system-ui, sans-serif" }}
           >
             SIDDARTHA DATTA
           </span>
         </div>

            {/* Mobile: Stacked Text */}
    <span className="flex flex-col font-semibold uppercase leading-[80%] tracking-tighter text-[#dadada] md:hidden text-[15vw]">
      <span>SIDDARTHA</span>
      <span>DATTA</span>
    </span>

        </h1>

        {/* 12-Column Grid */}
        <div className="relative grid w-full grid-cols-12 justify-between gap-x-4 px-4 md:mt-10 md:gap-y-[var(--space-md)]">
          
          {/* Left Column (Bio & Contact) */}
          <div className="col-span-12 flex flex-col justify-between gap-y-[var(--space-2xl)] pt-[var(--space-sm)] md:col-span-4 md:gap-y-[var(--space-md)]">
            <div className="flex flex-col gap-[var(--space-md)] md:gap-y-[var(--space-xl)]">
              {/* Down Arrow */}
              <div className="hidden overflow-clip md:block">
                <svg stroke="currentColor" fill="none" strokeWidth="1.25" viewBox="6 6 12 12" strokeLinecap="round" strokeLinejoin="round" className="mb-14 size-6 text-[#8C8C73]">
                  <line x1="7" y1="7" x2="17" y2="17"></line>
                  <polyline points="17 7 17 17 7 17"></polyline>
                </svg>
              </div>

              <div className="flex flex-col gap-y-[var(--space-sm)] md:gap-y-[var(--space-md)]">
                {/* Bio Text with Animation */}
                <p 
                  ref={bioTextRef}
                  className="text w-full max-w-[32ch] text-balance text-lg font-medium leading-snug text-[#8C8C73] xl:text-3xl"
                >
                  Open to job opportunities worldwide. Passionate about building polished, intuitive, and thoughtful digital experiences that leave a mark.
                </p>

                {/* Animated Contact Button */}
                <div ref={buttonContainerRef} className="overflow-clip mt-5" style={{opacity: 0, transform: 'translateY(20px)'}}>
                  <Link href="#Contact">
                    <button className="group relative flex h-fit w-fit items-center justify-center overflow-hidden rounded-full bg-[#1a1a1a] px-6 py-2 text-sm font-bold uppercase tracking-wide text-[#f1f0ed] md:py-3 md:text-base">
                      {/* Hover Fill Effect */}
                      <span className="absolute inset-0 z-10 block overflow-hidden">
                        <span className="block h-full w-full translate-y-full rounded-t-[15rem] bg-[#e63946] transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:translate-y-0 group-hover:rounded-none"></span>
                      </span>
                      {/* Text Slide Effect */}
                      <span className="relative z-20 block overflow-hidden">
                        <span className="flex transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:-translate-y-full">
                          CONTACT ↗
                        </span>
                        <span className="absolute top-0 left-0 block translate-y-full transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:translate-y-0">
                           CONTACT ↗
                        </span>
                      </span>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Center Column (Image) */}
          <div className="col-span-12 mt-8 flex flex-col items-start md:col-span-4 md:mt-0 md:items-center">
            <div className="flex h-fit w-fit flex-col items-center justify-center overflow-hidden rounded-md">
              <div className="relative h-[15vh] w-[40vw] max-w-lg overflow-hidden rounded-lg md:h-[50vh] md:w-full">
                <Image 
                  src="/1.webp" 
                  alt="Portfolio Image" 
                  fill
                  className="object-cover object-center grayscale transition-all duration-500 hover:grayscale-0"
                />
              </div>
            </div>
          </div>

          {/* Right Column (Status & Date) */}
          <div className="col-span-12 mt-4 flex w-full flex-col items-end justify-end md:col-span-4 md:mt-0">
            <div className="overflow-clip">
              <span className="block max-w-[15ch] text-right font-mono text-sm font-medium uppercase leading-snug tracking-wider text-[#8C8C73]">
                Available for work
              </span>
            </div>
            <div className="overflow-clip">
              <span className="block text-[length:var(--text-heading-2)] font-semibold uppercase leading-none tracking-tight text-[#1a1a1a]">
                Jun'25
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}