import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold"
      >
        PyCraftHub
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-4 text-gray-400 max-w-xl"
      >
        An open-source Minecraft server manager built for automation,
        performance, and control.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-8 flex gap-4"
      >
        <a className="px-6 py-3 bg-green-500 text-black rounded-xl font-semibold hover:scale-105 transition">
          Download
        </a>
        <a
          href="https://github.com/saransh-ops/PyCraftHub"
          className="px-6 py-3 border border-gray-600 rounded-xl hover:bg-gray-900 transition"
        >
          GitHub
        </a>
      </motion.div>
    </section>
  );
}
