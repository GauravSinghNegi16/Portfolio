import React, { useEffect, useRef } from "react"
import { IoChevronDownOutline } from "react-icons/io5"
import gsap from "gsap"

const ScrollDown = () => {
  const arrowRef = useRef(null)

  useEffect(() => {
    gsap.to(arrowRef.current, {
      y: 10,
      duration: 1,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
    })
  }, [])

  return (
    <div className="flex flex-col items-center text-gray-700">
      <span className="text-sm tracking-wide">Scroll</span>
      <IoChevronDownOutline
        ref={arrowRef}
        className="text-2xl"
      />
    </div>
  )
}

export default ScrollDown
