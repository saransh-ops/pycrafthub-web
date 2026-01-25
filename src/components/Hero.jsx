import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 bg-gradient-to-b from-black via-gray-900 to-black text-white">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-bold mb-4"
      >
        PyCraftHub
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8"
      >
        Open-source Minecraft Server Manager built for speed, control, and simplicity. Manage servers, plugins, mods, backups, and logs all in one place.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col md:flex-row gap-4"
      >
        <a
          href="https://github.com/saransh-ops/PyCraftHub/archive/refs/heads/master.zip"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-green-500 text-black rounded-xl font-bold hover:scale-110 hover:shadow-lg transition-all duration-300"
        >
          Download ZIP
        </a>

        <a
          href="https://github.com/saransh-ops/PyCraftHub"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-gray-600 rounded-xl hover:bg-gray-900 hover:shadow-md transition-all duration-300"
        >
          GitHub
        </a>
      </motion.div>
    </section>
  );
}
