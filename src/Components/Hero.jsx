import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import SplitType from 'split-type'
import { NavLink } from 'react-router-dom'

const Hero = () => {
    const heroRef = useRef(null)
    const pillRef = useRef(null)

    useEffect(() => {

        const ctx = gsap.context(() => {

            const splitHeadings = new SplitType('.heading', {
                types: 'words, chars'
            })

            gsap.from('.intro-pill', {
                y: -40,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            })

            gsap.from(splitHeadings.chars, {
                y: 80,
                opacity: 0,
                rotateX: -90,
                transformOrigin: '50% 50% -50',
                stagger: 0.02,
                duration: 1,
                ease: 'power4.out',
                delay: 0.2,
                force3D: true
            })

            gsap.from('.hero-para', {
                y: 40,
                opacity: 0,
                duration: 1,
                delay: 0.6,
                ease: 'power3.out'
            })

            gsap.from('.cta-btn', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                delay: 0.9,
                ease: 'power3.out'
            })

        }, heroRef)

        return () => ctx.revert()

    }, [])

    const pillEnter = () => {
        gsap.to(pillRef.current, {
            y: -4,
            scale: 1.05,
            rotateX: 8,
            boxShadow: "0px 10px 25px rgba(0,0,0,0.12)",
            duration: 0.3,
            ease: "power2.out"
        })
    }

    const pillLeave = () => {
        gsap.to(pillRef.current, {
            y: 0,
            scale: 1,
            rotateX: 0,
            boxShadow: "0px 0px 0px rgba(0,0,0,0)",
            duration: 0.3,
            ease: "power2.out"
        })
    }

    const handleHover = (e) => {
        gsap.to(e.currentTarget, {
            scale: 1.08,
            y: -3,
            duration: 0.3,
            ease: 'power2.out'
        })
    }

    const handleLeave = (e) => {
        gsap.to(e.currentTarget, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        })
    }

    return (
        <div
            ref={heroRef}
            className="relative w-full h-full bg-gray-100 flex flex-col items-center justify-center gap-6 px-4 md:px-0"
        >

            <p
                ref={pillRef}
                onMouseEnter={pillEnter}
                onMouseLeave={pillLeave}
                className="
                    intro-pill
                    text-center text-gray-600
                    rounded-full
                    border border-black/20
                    px-4 py-1
                    text-sm md:text-base
                    cursor-default
                    transition-colors duration-300
                "
            >
                👋 Hi, I’m Gaurav — a creative frontend developer
            </p>

            <div className="flex flex-col gap-3 md:gap-4 items-center text-center">
                <h1 className="heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight overflow-hidden md:py-2 break-words">
                    Web Designer
                </h1>

                <h2 className="heading text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold tracking-tight bg-gray-100 z-1 overflow-hidden break-words">
                    BUILDING <span className="hallow">MODERN</span> INTERFACES
                </h2>
            </div>

            <p className="hero-para w-9/10 md:max-w-xl text-center text-gray-500 text-sm md:text-lg lg:text-md leading-relaxed">
                Focused on clean UI, smooth motion, and performant React applications.
            </p>

            <div className="flex flex-col items-center justify-center sm:flex-row gap-4 sm:gap-8 mt-4 md:mt-3">
                <NavLink to="/projects">
                    <button
                        onMouseEnter={handleHover}
                        onMouseLeave={handleLeave}
                        className="cta-btn px-8 py-2 bg-black text-white rounded-lg text-base md:text-lg"
                    >
                        View Projects
                    </button>
                </NavLink>

                <NavLink to="/contact">
                    <button
                        onMouseEnter={handleHover}
                        onMouseLeave={handleLeave}
                        className="cta-btn px-8 py-2 border border-black rounded-lg text-base md:text-lg"
                    >
                        Contact Me
                    </button>
                </NavLink>
            </div>
        </div>
    )
}

export default Hero
