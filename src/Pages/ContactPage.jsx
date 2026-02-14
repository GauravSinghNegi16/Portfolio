import React from 'react'
import { IoIosMail } from "react-icons/io"
import { BsLinkedin } from "react-icons/bs"
import { ImGithub } from "react-icons/im"

const ContactPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center px-4">
      <div className="max-w-4xl mx-auto w-full px-4 md:px-10 text-center">

        <h1 className="text-3xl sm:text-4xl md:text-5xl heading mb-4 md:mb-6">
          Let’s Work Together
        </h1>

        <p className="text-gray-500 max-w-lg mx-auto text-sm sm:text-base mb-8 md:mb-10 leading-relaxed">
          Have a project in mind or just want to say hi?
          I’m always open to discussing new ideas and opportunities.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

          {/* Gmail */}
          <a
            href="mailto:your-email@gmail.com"
            className="w-1/2 sm:w-auto flex gap-2 items-center justify-center px-8 md:px-10 py-2 border border-black rounded-full text-sm tracking-wide hover:bg-black hover:text-white transition"
          >
            <IoIosMail className="text-xl" />
            Gmail
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/feed/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-1/2 sm:w-auto flex gap-2 items-center justify-center px-8 md:px-10 py-2 border border-black rounded-full text-sm tracking-wide hover:bg-black hover:text-white transition"
          >
            <BsLinkedin className="text-md" />
            LinkedIn
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/GauravSinghNegi16"
            target="_blank"
            rel="noopener noreferrer"
            className="w-1/2 sm:w-auto flex gap-2 items-center justify-center px-8 md:px-10 py-2 border border-black rounded-full text-sm tracking-wide hover:bg-black hover:text-white transition"
          >
            <ImGithub className="text-lg" />
            GitHub
          </a>

        </div>

      </div>
    </div>
  )
}

export default ContactPage
