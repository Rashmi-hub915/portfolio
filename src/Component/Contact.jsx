import React from 'react'
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPaperPlane, FaPhoneAlt } from 'react-icons/fa'

const Contact = () => {
  return (
    <>
    <section
      id="contact"
      className="py-24 px-6 bg-slate-900 text-white scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest font-medium">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Contact Me
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Looking for a Frontend Developer? Let's connect and discuss
            opportunities, projects, or collaborations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 transition duration-300">

            <h3 className="text-2xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400 text-xl" />
                <div>
                  <p className="text-slate-400 text-sm">Email</p>
                  <a
                    href="mailto:rashmirashmi0027@gmail.com"
                    className="hover:text-cyan-400 transition"
                  >
                    rashmirashmi0027@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-cyan-400 text-xl" />
                <div>
                  <p className="text-slate-400 text-sm">Phone</p>
                  <a
                    href="tel:+919019863984"
                    className="hover:text-cyan-400 transition"
                  >
                    +91 90198 63984
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-cyan-400 text-xl" />
                <div>
                  <p className="text-slate-400 text-sm">Location</p>
                  <p>Hassan, Karnataka, India</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <h4 className="text-lg font-semibold mb-4">
                Follow Me
              </h4>

              <div className="flex gap-4">
                <a
                  href="https://linkedin.com/in/yourprofile"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 flex items-center justify-center bg-slate-800 rounded-full hover:bg-cyan-500 transition duration-300"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 flex items-center justify-center bg-slate-800 rounded-full hover:bg-cyan-500 transition duration-300"
                >
                  <FaGithub />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 transition duration-300">

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 focus:border-cyan-400 outline-none transition"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 focus:border-cyan-400 outline-none transition"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 focus:border-cyan-400 outline-none transition resize-none"
              />

              <button
                type="submit"
                className="
                  w-full
                  flex
                  items-center
                  justify-center
                  gap-2
                  bg-cyan-500
                  hover:bg-cyan-600
                  py-4
                  rounded-xl
                  font-semibold
                  transition
                  hover:scale-105
                "
              >
                <FaPaperPlane />
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
    </>
  )
}

export default Contact