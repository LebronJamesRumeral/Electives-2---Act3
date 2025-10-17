"use client";

import { motion } from "framer-motion";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white font-inter px-6 py-12">
      <motion.header
        className="text-center mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          My Portfolio
        </h1>
        <p className="text-gray-300 max-w-xl text-center">
          A showcase of my projects, skills, and creative work.
        </p>
      </motion.header>

      {/* About Section */}
      <motion.section
        id="about"
        className="max-w-4xl w-full bg-gray-800/70 p-8 rounded-2xl shadow-lg mb-10 backdrop-blur-sm border border-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-3xl font-semibold mb-3 text-blue-400">About Me</h2>
        <p className="text-gray-300 leading-relaxed">
          I’m <span className="font-semibold">Lebron James Rumeral</span>, a full-stack developer
          who loves crafting fast, interactive web apps with modern tools like Next.js and Tailwind CSS.
        </p>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        id="skills"
        className="max-w-4xl w-full bg-gray-800/70 p-8 rounded-2xl shadow-lg mb-10 backdrop-blur-sm border border-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-3xl font-semibold mb-6 text-emerald-400">Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-gray-200">
          {["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind", "Node.js", "MySQL", "Git"].map(
            (skill) => (
              <motion.div
                key={skill}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-700/50 rounded-lg py-3 text-center border border-gray-600"
              >
                {skill}
              </motion.div>
            )
          )}
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        id="projects"
        className="max-w-4xl w-full bg-gray-800/70 p-8 rounded-2xl shadow-lg mb-10 backdrop-blur-sm border border-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="text-3xl font-semibold mb-6 text-purple-400">Projects</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            {
              title: "E-Commerce Website",
              desc: "A full-featured e-commerce app with React, MySQL, and JWT authentication.",
            },
            {
              title: "Event Management System",
              desc: "A modern event app with admin controls and EmailJS notifications.",
            },
          ].map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-700/50 rounded-lg p-6 border border-gray-600 hover:border-blue-500 transition"
            >
              <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
              <p className="text-gray-300 text-sm">{project.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="max-w-4xl w-full bg-gray-800/70 p-8 rounded-2xl shadow-lg text-center border border-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-3xl font-semibold mb-3 text-pink-400">Contact</h2>
        <p className="text-gray-300 mb-6">
          Let’s build something awesome together!  
          Reach out to me at <span className="font-semibold">lebronrumeral@gmail.com</span>.
        </p>
        <a
          href="mailto:lebronrumeral@gmail.com"
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg hover:scale-105 transition-transform"
        >
          Send Email
        </a>
      </motion.section>
    </main>
  );
}
