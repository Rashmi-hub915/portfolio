import React from 'react'
import img2 from "../assets/images/image2.png"

const About = () => {
  return (
    <>
    <section
      id="about"
      className="py-24 px-6 bg-slate-900 text-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image Section */}
          <div className="flex justify-center">
            <div className="relative group">

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-3xl"></div>

              <img
                src={img2}
                alt="About"
                className="
                  relative
                  w-full
                  max-w-md
                  rounded-3xl
                  border border-slate-700
                  shadow-2xl
                  transition-all
                  duration-500
                  group-hover:scale-105
                  group-hover:border-cyan-400
                "
              />
            </div>
          </div>

          {/* Content Section */}
          <div>
            <p className="text-cyan-400 font-semibold mb-3 tracking-wider uppercase">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Frontend Developer &
              <span className="text-cyan-400"> Java Enthusiast</span>
            </h2>

            <p className="text-slate-300 leading-relaxed mb-5">
              I'm <span className="text-cyan-400 font-semibold">Rashmi K U</span>,
              an enthusiastic developer pursuing Electronics and Communication
              Engineering at Malnad College of Engineering with a CGPA of 9.4.
            </p>

            <p className="text-slate-400 leading-relaxed mb-8">
              I enjoy building responsive web applications using React,
              JavaScript, Tailwind CSS, and Core Java. I'm passionate about
              creating intuitive user experiences and continuously learning
              modern technologies to become a Full Stack Developer.
            </p>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-5">

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 hover:border-cyan-400 transition duration-300">
                <h3 className="text-3xl font-bold text-cyan-400">
                  9.4
                </h3>
                <p className="text-slate-400">
                  CGPA
                </p>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 hover:border-cyan-400 transition duration-300">
                <h3 className="text-3xl font-bold text-cyan-400">
                  4+
                </h3>
                <p className="text-slate-400">
                  Projects
                </p>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 hover:border-cyan-400 transition duration-300">
                <h3 className="text-3xl font-bold text-cyan-400">
                  React
                </h3>
                <p className="text-slate-400">
                  Frontend
                </p>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 hover:border-cyan-400 transition duration-300">
                <h3 className="text-3xl font-bold text-cyan-400">
                  Open
                </h3>
                <p className="text-slate-400">
                  To Opportunities
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>

    </>
  )
}

export default About