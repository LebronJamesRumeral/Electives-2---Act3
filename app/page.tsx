"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white font-inter">
      <motion.h1
        className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Lebron James Rumeral
      </motion.h1>

      <motion.p
        className="text-gray-300 text-lg mb-10 text-center max-w-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Full Stack Developer & UI/UX Designer passionate about building functional and elegant digital experiences.
      </motion.p>

      <motion.div
        className="flex flex-wrap justify-center gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <button
          onClick={() => router.push("/portfolio")}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg hover:shadow-blue-500/50 hover:scale-105 transition-transform"
        >
          Portfolio
        </button>

        <button
          onClick={() => router.push("/about")}
          className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 rounded-xl shadow-lg hover:shadow-emerald-500/50 hover:scale-105 transition-transform"
        >
          About Me
        </button>

        <button
          onClick={() => router.push("/contact")}
          className="px-6 py-3 bg-gradient-to-r from-pink-600 to-rose-500 rounded-xl shadow-lg hover:shadow-pink-500/50 hover:scale-105 transition-transform"
        >
          Contact
        </button>
      </motion.div>
    </main>
  );
}
