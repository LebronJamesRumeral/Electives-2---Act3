"use client";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8 text-center font-inter">
      <motion.h1
        className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        About Me
      </motion.h1>
      <motion.p
        className="text-gray-300 max-w-2xl leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        I’m a full-stack developer who loves building clean, fast, and intuitive web apps.
        My focus is on creating delightful user experiences with seamless functionality.
      </motion.p>
    </main>
  );
}
