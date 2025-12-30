"use client"

export default function Services() {
  const services = [
    {
      number: "01",
      title: "Full-Stack Development",
      description:
        "From frontend interactions to backend APIs, I build complete web solutions. I work with modern stacks to deliver apps that are scalable, maintainable, and ready for real-world users.",
      items: ["React, Node.js, Express.js", "REST APIs, Firebase, Docker", "Git, GitHub, Postman"],
    },
    {
      number: "02",
      title: "UI/UX & Frontend",
      description:
        "Design is more than looks — it's about clarity and connection. I design and develop clean, responsive interfaces that feel intuitive across devices. My focus is on clarity, accessibility, and seamless user experiences.",
      items: ["NextJs, TailwindCSS, GSAP", "Figma to Code", "HTML, CSS, JavaScript"],
    },
    {
      number: "03",
      title: "Optimization",
      description:
        "Beyond handling data, I'm driven by the challenge of turning complex raw inputs into reliable, usable systems. I enjoy designing pipelines that power insights and apply core CS principles to build for scale, speed, and stability.",
      items: ["Data Structures & Algorithms", "DBMS, OOP, OS Fundamentals", "Data Pipelines, ETL, and Scalability"],
    },
  ]

  const titleHeight = 100
  const totalCards = services.length
  const initialOffset = 100 // Starting position for first card

  return (
    <section className="relative bg-[#0a0a0a] text-white">
      {/* Header Section */}
      <div className="px-6 py-16 md:px-16 md:py-24">
        <div className="relative flex w-full flex-col gap-y-8 md:gap-y-12">
          <h1 className="text-balance text-5xl font-bold md:text-7xl">What I Do /</h1>

          <div className="flex flex-col gap-8 md:grid md:grid-cols-12 md:gap-x-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8 md:col-span-7 md:col-start-6">
              <span className="text-sm font-medium uppercase tracking-wider text-gray-500 sm:pt-1">(Services)</span>
              <p className="text-pretty max-w-[40ch] text-base font-medium leading-relaxed text-gray-300 md:text-lg">
                I specialize in building full-stack web applications that are fast, reliable, and user-friendly. With a
                solid foundation in both frontend and backend technologies, I help bring ideas to life whether it's for
                a business, a startup, or a product team.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        {services.map((service, index) => {
          // Calculate the sticky top position - starts at initialOffset, then each card adds titleHeight
          const stickyTop = initialOffset + (index * titleHeight)

          return (
            <div
              key={index}
              style={{
                position: "sticky",
                top: stickyTop,
                zIndex: index + 1,
                // All cards get the same margin-bottom for consistent behavior
                marginBottom: titleHeight,
                // Add minimum height to first card to prevent overlap
                minHeight: index === 0 ? "72vh" : "auto",
              }}
              className="border-t border-gray-800 bg-[#0a0a0a]"
            >
              {/* Title Section */}
              <div style={{ height: titleHeight }} className="flex items-center px-6 md:px-16">
                <div className="flex w-full flex-col gap-2 md:grid md:grid-cols-12 md:items-center md:gap-x-8">
                  <span className="text-lg font-semibold text-gray-500 md:col-span-2 md:text-xl">
                    ({service.number})
                  </span>
                  <h3 className="text-balance text-2xl font-semibold leading-tight md:col-span-10 md:col-start-3 md:text-4xl lg:text-5xl">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Content Section */}
              <div className="bg-[#0a0a0a] px-6 pb-16 md:px-16 md:pb-24">
                <div className="flex flex-col gap-8 md:grid md:grid-cols-12 md:gap-x-8">
                  <div className="flex flex-col gap-8 md:col-span-7 md:col-start-6">
                    <p className="text-pretty max-w-[45ch] text-base font-medium leading-relaxed text-gray-400 md:text-lg">
                      {service.description}
                    </p>

                    <div className="flex flex-col divide-y divide-gray-800/50">
                      {service.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center gap-4 py-4 md:gap-6 md:py-5">
                          <span className="font-mono text-xs font-medium text-gray-600">0{itemIndex + 1}</span>
                          <span className="text-base font-semibold text-white md:text-lg">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}