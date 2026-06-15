import React from 'react'
import img1 from "../assets/images/profile (2).jpeg"
const Hero = () => {
  return (
    <>
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-20 bg-slate-950 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div className="animate-[fadeIn_1s_ease-in-out]">
          <p className="text-cyan-400 font-medium mb-3 text-lg">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              RASHMI K U
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-slate-300 mb-6">
            Frontend Developer
          </h2>

          <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
            I build responsive and interactive web applications using
            React, JavaScript, Tailwind CSS and modern web technologies.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-cyan-500 rounded-xl font-medium hover:bg-cyan-600 hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/20"
            >
              View Projects
            </a>

            <a
              href="/RASHMI (2).pdf"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-slate-700 rounded-xl hover:border-cyan-400 hover:text-cyan-400 hover:scale-105 transition-all duration-300"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex justify-center">
          <div className="relative group">

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

            {/* Profile Image */}
            <img
              src={img1}
              alt="Profile"
              className="
                relative
                w-72 h-72
                sm:w-80 sm:h-80
                md:w-96 md:h-96
                object-cover
                rounded-full
                border-4 border-slate-800
                shadow-2xl
                transition-all duration-500
                group-hover:scale-105
                group-hover:border-cyan-400
                animate-float
              "
            />
          </div>
        </div>

      </div>
    </section>
    
    </>
  )
}

export default Hero