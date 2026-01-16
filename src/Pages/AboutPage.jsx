import React from 'react'
import mainImage from '../Image/MainImage.png'
import { NavLink } from 'react-router-dom'

const AboutPage = () => {
    return (
        <div className="bg-gray-100 w-full h-screen">
            <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row h-full md:px-10 lg:px-0">

                {/* TEXT SECTION */}
                <div className="w-full h-[65%] md:w-6/10 md:h-full flex flex-col gap-4 md:gap-5 px-5 md:px-10 py-10 md:py-20">

                    <h1 className="text-sm md:text-xl heading">
                        About Me
                    </h1>

                    <div>
                        <h1 className="heading text-3xl md:text-6xl lg:text-7xl leading-tight">
                            Hi, I'm <span className="hallow font-bold lg:font-semibold">Gaurav</span>
                        </h1>
                        <h1 className="heading text-xl md:text-3xl">
                            Web Designer & Developer
                        </h1>
                    </div>

                    <p className="w-full md:w-6/10 text-gray-500 text-sm md:text-md leading-relaxed">
                        I’m a full-stack web developer who enjoys building web applications.
                        I focus on creating clean user interfaces while ensuring smooth performance.
                    </p>

                    <p className="w-full hidden md:block md:w-6/10 text-gray-500 text-sm md:text-md leading-relaxed">
                        From designing responsive frontends to developing backend,
                        I love turning ideas into fully functional products.
                    </p>

                    <NavLink to="/contact">
                        <button className="mt-4 md:mt-5 secondHeading px-8 py-2 border border-black rounded-lg text-sm md:text-lg hover:bg-black hover:text-white transition">
                            Start a Project
                        </button>
                    </NavLink>
                </div>

                {/* IMAGE SECTION */}
                <div className="w-full h-[45%] md:w-4/10 md:h-full flex justify-center">
                    <div
                        className="
                          w-[80%]
                          h-[420px]
                          md:h-[90%]
                          bg-gray-200
                          rounded-b-full
                          overflow-hidden
                          hover:bg-[#cbb0ec]
                          transition duration-300
                        "
                    >
                        <img
                            src={mainImage}
                            alt=""
                            className="w-full h-full object-cover hover:scale-105 transition duration-300"
                        />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AboutPage
