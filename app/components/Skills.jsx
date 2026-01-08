"use client"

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
    <section id="Skills" className="bg-[#0a0a0a] px-6 py-16 text-white md:px-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <h2 className="mb-12 text-4xl font-bold md:mb-16 md:text-6xl lg:text-7xl">
          Skills /
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-16">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-6">
              {/* Category Title */}
              <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-gray-500">
                {category.title}
              </h3>

              {/* Skills List */}
              <ul className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="text-gray-300 transition-colors duration-300 hover:text-white"
                  >
                    <span className="font-mono text-base md:text-lg">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}