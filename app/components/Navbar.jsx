"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { gsap } from 'gsap';

export default function Navbar() {
  const [displayText, setDisplayText] = useState("");
  const fullText = "Web Developer & Designer";
  const navLinksRef = useRef([]);
  
  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 80); // Adjust speed here (lower = faster)

    // Animate navigation links TO visible state
    gsap.to(navLinksRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.15,
      delay: 0.3
    });

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="top-0 z-50 w-full bg-[#f1f0ed] backdrop-blur-sm text-[#8C8C73]">
      <div className="section-padding-x px-12 py-4 md:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4">

        {/* Left - Title */}
        <div className="lg:col-span-8">
          <span className="block font-medium text-lg md:text-2xl">
            {displayText}
          </span>
        </div>

        {/* Right - Navigation */}
        <nav className="lg:col-span-4 lg:flex lg:justify-end">
          <ul className="flex flex-col md:flex-row gap-3 md:gap-6 font-medium text-lg md:text-2xl">
            <li ref={el => navLinksRef.current[0] = el} style={{opacity: 0, transform: 'translateY(-30px)'}}>
              <Link href="#Services" className="group relative block overflow-hidden">
                <span className="block w-full transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] translate-y-0 group-hover:-translate-y-full">
                  Services
                </span>
                <span className="absolute top-0 left-0 block w-full translate-y-full transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] group-hover:translate-y-0">
                  Services
                </span>
              </Link>
            </li>
            <li ref={el => navLinksRef.current[1] = el} style={{opacity: 0, transform: 'translateY(-30px)'}}>
              <Link href="#Works" className="group relative block overflow-hidden">
                <span className="block w-full transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] translate-y-0 group-hover:-translate-y-full">
                  Works
                </span>
                <span className="absolute top-0 left-0 block w-full translate-y-full transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] group-hover:translate-y-0">
                  Works
                </span>
              </Link>
            </li>
            <li ref={el => navLinksRef.current[2] = el} style={{opacity: 0, transform: 'translateY(-30px)'}}>
              <Link href="#About" className="group relative block overflow-hidden">
                <span className="block w-full transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] translate-y-0 group-hover:-translate-y-full">
                  About
                </span>
                <span className="absolute top-0 left-0 block w-full translate-y-full transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] group-hover:translate-y-0">
                  About
                </span>
              </Link>
            </li>
            <li ref={el => navLinksRef.current[3] = el} style={{opacity: 0, transform: 'translateY(-30px)'}}>
              <Link href="#Contact" className="group relative block overflow-hidden">
                <span className="block w-full transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] translate-y-0 group-hover:-translate-y-full">
                  Contact
                </span>
                <span className="absolute top-0 left-0 block w-full translate-y-full transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] group-hover:translate-y-0">
                  Contact
                </span>
              </Link>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
}