import React from 'react'
import { projects } from '../data/dataportfolio'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
const Projects = () => {
  return (
    <>
    <section
      id="projects"
      className="py-24 px-6 bg-slate-950 text-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-medium tracking-wider uppercase">
            Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Featured Projects
          </h2>

          <p className="text-slate-400 mt-4">
            Some projects I've built while learning and exploring modern web technologies.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="
                group
                relative
                bg-slate-900
                border
                border-slate-800
                rounded-3xl
                p-6
                overflow-hidden
                transition-all
                duration-500
                hover:-translate-y-3
                hover:border-cyan-400
                hover:shadow-xl
                hover:shadow-cyan-500/10
              "
            >
              {/* Project Number */}
              <span className="absolute top-5 right-5 text-5xl font-bold text-slate-800">
                0{index + 1}
              </span>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition">
                {project.title}
              </h3>

              <p className="text-slate-400 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-3 mb-8">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="
                      px-3 py-1
                      bg-slate-800
                      rounded-full
                      text-sm
                      text-cyan-400
                      border border-slate-700
                      hover:border-cyan-400
                      transition
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex items-center gap-2
                    px-5 py-2
                    bg-cyan-500
                    rounded-xl
                    hover:bg-cyan-600
                    transition
                  "
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex items-center gap-2
                    px-5 py-2
                    border border-slate-700
                    rounded-xl
                    hover:border-cyan-400
                    hover:text-cyan-400
                    transition
                  "
                >
                  <FaExternalLinkAlt />
                  Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    
    </>
  )
}

export default Projects