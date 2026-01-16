import React, { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AiOutlineHome } from "react-icons/ai"
import { GoPerson } from "react-icons/go"
import { SlMagicWand } from "react-icons/sl"
import { BiMessageRounded } from "react-icons/bi"
import { RxGear } from "react-icons/rx";


const Sidebar = () => {

  const location = useLocation()
  const [isActive, setIsActive] = useState("home")

  useEffect(() => {
    if (location.pathname === "/") setIsActive("home")
    else if (location.pathname === "/about") setIsActive("about")
    else if (location.pathname === "/projects") setIsActive("project")
    else if (location.pathname === "/reviews") setIsActive("review")
    else if (location.pathname === "/contact") setIsActive("contact")
  }, [location.pathname])

  return (
    <div
      className="fixed bottom-2 left-1/2 -translate-x-1/2
    md:top-1/2 md:bottom-auto md:left-10 md:-translate-y-1/2
    px-3 py-2 rounded-md
    flex md:flex-col
    bg-white
    items-center justify-center
    text-xl gap-2 font-bold z-50"
    >

      <NavLink to="/">
        <AiOutlineHome
          onClick={() => setIsActive("home")}
          className={`hover:bg-gray-200 p-2 rounded-md text-4xl cursor-pointer
          ${isActive === "home" ? "bg-gray-200" : ""}`}
        />
      </NavLink>

      <NavLink to="/about">
        <GoPerson
          onClick={() => setIsActive("about")}
          className={`hover:bg-gray-200 p-2 rounded-md text-4xl cursor-pointer
          ${isActive === "about" ? "bg-gray-200" : ""}`}
        />
      </NavLink>

      <NavLink to="/projects">
        <SlMagicWand
          onClick={() => setIsActive("project")}
          className={`hover:bg-gray-200 p-2 rounded-md text-4xl cursor-pointer
          ${isActive === "project" ? "bg-gray-200" : ""}`}
        />
      </NavLink>

      <NavLink to="/techstack">
        <RxGear 
          onClick={() => setIsActive("review")}
          className={`hover:bg-gray-200 p-2 rounded-md text-4xl cursor-pointer
          ${isActive === "review" ? "bg-gray-200" : ""}`}
        />
      </NavLink>

      <NavLink to="/contact">
        <BiMessageRounded
          onClick={() => setIsActive("contact")}
          className={`hover:bg-gray-200 p-2 rounded-md text-4xl cursor-pointer
          ${isActive === "contact" ? "bg-gray-200" : ""}`}
        />
      </NavLink>

    </div>
  )
}

export default Sidebar
