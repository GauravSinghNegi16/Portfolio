import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { NavLink } from 'react-router-dom'

const Hero = () => {
    const circleRef = useRef(null)

    useEffect(() => {
        if (!circleRef.current) return

        const tween = gsap.to(circleRef.current, {
            rotate: 360,
            transformOrigin: '50% 50%',
            duration: 16,
            repeat: -1,
            ease: 'linear',
        })

        const el = circleRef.current
        const pause = () => tween.pause()
        const resume = () => tween.resume()

        el.addEventListener('mouseenter', pause)
        el.addEventListener('mouseleave', resume)

        return () => {
            el.removeEventListener('mouseenter', pause)
            el.removeEventListener('mouseleave', resume)
            tween.kill()
        }
    }, [])

    return (
        <div className="relative w-full h-full bg-gray-100 flex flex-col items-center justify-center gap-6 px-4 md:px-0">

            {/* Intro pill */}
            <p className="text-center text-gray-600 rounded-full border border-black/20 px-4 py-1 text-sm md:text-base hover:cursor-pointer">
                👋 Hi, I’m Gaurav — a creative frontend developer
            </p>

            {/* Headings */}
            <div className="flex flex-col gap-3 md:gap-4 items-center text-center">
                <h1 className="heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight">
                    Web Designer
                </h1>
                <h2 className="heading text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold tracking-tight bg-gray-100 z-1">
                    BUILDING <span className="hallow">MODERN</span> INTERFACES
                </h2>
            </div>

            <p className="max-w-md md:max-w-xl text-center text-gray-500 text-sm md:text-lg lg:text-md leading-relaxed">
                Focused on clean UI, smooth motion, and performant React applications.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-4 md:mt-3">
                <NavLink to="/projects">
                    <button className="px-8 py-2 bg-black text-white rounded-lg text-base md:text-lg hover:scale-105 transition hover:cursor-pointer">
                        View Projects
                    </button>
                </NavLink>

                <NavLink to="/contact">
                    <button className="px-8 py-2 border border-black rounded-lg text-base md:text-lg hover:bg-black hover:text-white transition hover:cursor-pointer">
                        Contact Me
                    </button>
                </NavLink>
            </div>

            {/* 🔵 Circular Navigation Element */}
            <div className="hidden  absolute top-[45vh] right-[5%] -translate-y-1/2 w-28 h-28 lg:w-35 lg:h-35 items-center justify-center hover:opacity-100 transition">

                <svg
                    ref={circleRef}
                    viewBox="0 0 100 100"
                    className="w-full h-full cursor-pointer"
                >
                    <defs>
                        <path
                            id="circlePath"
                            d="
                M 50, 50
                m -34, 0
                a 34,34 0 1,1 68,0
                a 34,34 0 1,1 -68,0
              "
                        />
                    </defs>

                    <text
                        className="uppercase tracking-[3px] fill-black"
                        style={{ fontSize: '10px' }}
                    >
                        <textPath href="#circlePath">
                            VIEW • WORK • VIEW • WORK •
                        </textPath>
                    </text>
                </svg>

                <span className="absolute text-4xl lg:text-5xl pointer-events-none">✦</span>
            </div>

        </div>
    )
}

export default Hero
