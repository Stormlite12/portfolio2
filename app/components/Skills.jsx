"use client"
import { useEffect, useRef } from 'react'

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Languages & Tools",
      skills: [
        "Python",
        "SQL",
        "C++",
        "Java",
        "Typescript",
        "JavaScript",
        "Git",
        "Postman",
        "Docker",
        "Firebase"
      ]
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        "React",
        "Node.js",
        "Express.js",
        "Flask",
        "Bootstrap",
        "jQuery",
        "TailwindCSS",
        "Framer Motion",
        "GSAP"
      ]
    },
    {
      title: "Core CS Concepts",
      skills: [
        "DSA",
        "DBMS",
        "OOP",
        "Operating Systems",
        "System Design"
      ]
    }
  ];

  return (
    <section className="bg-[#0a0a0a] px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <h2 className="mb-8 text-center text-4xl font-bold text-white md:mb-12 md:text-6xl lg:text-7xl animate-fade-in">
          Skills
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="group space-y-6 opacity-0 animate-slide-up"
              style={{ animationDelay: `${categoryIndex * 150}ms` }}
            >
              {/* Category Title */}
              <h3 className="border-b border-gray-800 pb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 transition-colors duration-300 group-hover:border-gray-600 group-hover:text-gray-400">
                {category.title}
              </h3>

              {/* Skills List */}
              <ul className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="opacity-0 animate-fade-in-item"
                    style={{ animationDelay: `${(categoryIndex * 150) + (skillIndex * 50)}ms` }}
                  >
                    <span className="group/skill relative block h-fit select-none overflow-hidden font-medium">
                      {/* Default state */}
                      <span className="block w-full translate-y-0 text-gray-400 transition-all duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] group-hover/skill:-translate-y-full group-hover/skill:text-white">
                        <h4 className="cursor-default font-mono text-sm md:text-base">
                          {skill}
                        </h4>
                      </span>
                      
                      {/* Hover state */}
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 block w-full translate-y-full text-white transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] group-hover/skill:translate-y-0"
                      >
                        <h4 className="cursor-default font-mono text-sm md:text-base">
                          {skill}
                        </h4>
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-item {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }

        .animate-fade-in-item {
          animation: fade-in-item 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
}