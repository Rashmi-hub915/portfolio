import React from 'react'
import {skills} from "../data/dataportfolio"

const Skills = () => {
  return (
   <>
   <section
      id="skills"
      className="py-24 px-6 bg-slate-950 text-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-medium tracking-wider uppercase">
            My Expertise
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Technical Skills
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Technologies and tools I use to build responsive,
            scalable and modern applications.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 gap-8">

          {skills.map((skill) => (
            <div
              key={skill.category}
              className="
                bg-slate-900
                border
                border-slate-800
                rounded-3xl
                p-6
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-cyan-400
                hover:shadow-lg
                hover:shadow-cyan-500/10
              "
            >
              <h3 className="text-2xl font-bold text-cyan-400 mb-6">
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="
                      px-4 py-2
                      bg-slate-800
                      rounded-full
                      border
                      border-slate-700
                      text-slate-300
                      hover:text-cyan-400
                      hover:border-cyan-400
                      hover:scale-105
                      transition-all
                      duration-300
                      cursor-default
                    "
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 text-center hover:border-cyan-400 transition">
            <h3 className="text-4xl font-bold text-cyan-400">
              9+
            </h3>
            <p className="text-slate-400 mt-2">
              Technologies
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 text-center hover:border-cyan-400 transition">
            <h3 className="text-4xl font-bold text-cyan-400">
              React
            </h3>
            <p className="text-slate-400 mt-2">
              Frontend Development
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 text-center hover:border-cyan-400 transition">
            <h3 className="text-4xl font-bold text-cyan-400">
              Java
            </h3>
            <p className="text-slate-400 mt-2">
              Core Programming
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 text-center hover:border-cyan-400 transition">
            <h3 className="text-4xl font-bold text-cyan-400">
              SQL
            </h3>
            <p className="text-slate-400 mt-2">
              Database Management
            </p>
          </div>

        </div>
      </div>
    </section>
   </>
  )
}

export default Skills