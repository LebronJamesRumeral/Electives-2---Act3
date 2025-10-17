"use client";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8 text-center font-inter">
      <motion.h1
        className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Contact Me
      </motion.h1>
      <motion.p
        className="text-gray-300 mb-8 max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Have a question or collaboration in mind? Let’s connect!
      </motion.p>

      <a
        href="mailto:lebronrumeral@gmail.com"
        className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-xl shadow-lg hover:scale-105 transition-transform"
      >
        Send Message
      </a>
    </main>
  );
}
