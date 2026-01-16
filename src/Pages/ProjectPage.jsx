import React, { useState } from "react"
import ScrollDown from "../Components/ScrollDown"

const productsData = [
  {
    title: "Quickblog",
    description:
      "A modern blogging platform with clean UI and responsive design.",
    image: "https://i.pinimg.com/736x/7f/63/36/7f63363c5accc0ae46a02d51f283781c.jpg",
    githubLink: "https://github.com/GauravSinghNegi16/Blog_website?tab=readme-ov-file",
    liveLink: "https://blog-website-peach-nine.vercel.app/",
  },
]

function ProjectPage() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="bg-gray-100 mx-w-6xl min-h-screen py-6 md:py-10 px-6 md:px-[10%]">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto px-4 md:px-0 py-6 md:py-10 border-b">
        <h1 className="text-3xl sm:text-4xl md:text-5xl heading">
          Projects – Things I’ve Built
        </h1>
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto  md:px-0 py-6 md:py-10">

        <div className="w-full">
          <div className="flex flex-col gap-6">

            {productsData.map((product, index) => (
              <div
                key={index}
                onMouseEnter={() => setActiveIndex(index)}
                className="
                  cursor-pointer border-b border-black/30
                  py-5 flex flex-col md:flex-row
                  gap-4 md:gap-0
                  hover:bg-black/5 px-2
                "
              >
                {/* TEXT */}
                <div className="w-full md:w-[75%]">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl heading mb-2">
                    {product.title}
                  </h2>
                  <p className="text-gray-500 max-w-3xl text-sm sm:text-base leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* BUTTONS */}
                <div className="w-full md:w-[25%] flex md:flex-col lg:flex-row  items-start md:items-center gap-3 md:gap-4">
                  <button
                    onClick={() => window.open(product.liveLink, "_blank")}
                    className="h-8 secondHeading px-5 border border-black rounded-full text-sm bg-black text-white hover:scale-105 transition"
                  >
                    View Live
                  </button>

                  <button
                    onClick={() => window.open(product.githubLink, "_blank")}
                    className="h-8 secondHeading px-5 border border-black rounded-full text-sm hover:bg-black hover:text-white transition"
                  >
                    Git Hub
                  </button>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>

      {/* SCROLL INDICATOR (desktop only) */}
      <div className="hidden md:block absolute bottom-2 left-1/2 -translate-x-1/2">
        <ScrollDown />
      </div>

    </div>
  )
}

export default ProjectPage
