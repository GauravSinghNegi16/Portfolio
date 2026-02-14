import React, { useEffect, useRef } from "react"
import gsap from "gsap"

const TechStackPage = () => {

  const cloudRef = useRef([])

  useEffect(() => {
    cloudRef.current.forEach((el, i) => {
      gsap.to(el, {
        y: "+=12",
        duration: 3 + i * 0.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    })
  }, [])

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto px-2 md:px-10 py-8 md:py-20">

        {/* HEADER */}
        <div className="border-b flex flex-col md:flex-row md:justify-between md:items-center gap-4 md:gap-0 pb-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl heading">
            Skills & Tech Stack
          </h1>
          <p className="text-gray-500 max-w-sm text-sm md:text-base">
            Tools and technologies I use to build clean, responsive and animated web interfaces.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-5">

          {/* Frontend */}
          <div className="border border-black/20 rounded-2xl p-6 md:p-10 hover:border-black transition">
            <h2 className="text-xl md:text-2xl heading mb-3 md:mb-4">
              Frontend
            </h2>
            <p className="text-gray-500 mb-4 md:mb-6 text-sm md:text-base">
              Building component-driven interfaces with a focus on performance and clarity.
            </p>
            <div className="flex flex-wrap gap-2">
              {["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"].map((elem, index) => (
                <button
                  key={index}
                  className="px-4 py-1 bg-gray-200 text-gray-600 rounded-full text-xs md:text-sm tracking-wide hover:bg-black hover:text-white transition"
                >
                  {elem}
                </button>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="border border-black/20 rounded-2xl p-6 md:p-10 hover:border-black transition">
            <h2 className="text-xl md:text-2xl heading mb-3 md:mb-4">
              Backend
            </h2>
            <p className="text-gray-500 mb-4 md:mb-6 text-sm md:text-base">
              Building reliable server-side logic, APIs, and databases that power scalable applications.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Node.js", "Express.js", "MongoDB"].map((elem, index) => (
                <button
                  key={index}
                  className="px-4 py-1 bg-gray-200 text-gray-600 rounded-full text-xs md:text-sm tracking-wide hover:bg-black hover:text-white transition"
                >
                  {elem}
                </button>
              ))}
            </div>
          </div>

          {/* Animations */}
          <div className="border border-black/20 rounded-2xl p-6 md:p-10 hover:border-black transition">
            <h2 className="text-xl md:text-2xl heading mb-3 md:mb-4">
              Animations
            </h2>
            <p className="text-gray-500 mb-4 md:mb-6 text-sm md:text-base">
              Enhancing user experience with smooth, meaningful motion.
            </p>
            <div className="flex flex-wrap gap-2">
              {["GSAP", "Framer Motion", "ScrollTrigger"].map((elem, index) => (
                <button
                  key={index}
                  className="px-4 py-1 bg-gray-200 text-gray-600 rounded-full text-xs md:text-sm tracking-wide hover:bg-black hover:text-white transition"
                >
                  {elem}
                </button>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="border border-black/20 rounded-2xl p-6 md:p-10 hover:border-black transition">
            <h2 className="text-xl md:text-2xl heading mb-3 md:mb-4">
              Tools
            </h2>
            <p className="text-gray-500 mb-4 md:mb-6 text-sm md:text-base">
              Tools I use to design, version, and ship projects efficiently.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Git", "GitHub", "VS Code"].map((elem, index) => (
                <button
                  key={index}
                  className="px-4 py-1 bg-gray-200 text-gray-600 rounded-full text-xs md:text-sm tracking-wide hover:bg-black hover:text-white transition"
                >
                  {elem}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default TechStackPage
