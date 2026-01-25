import { motion } from "framer-motion";

// Replace these with your actual screenshots later
const screenshots = [
  { src: "/screenshots/dashboard.png", alt: "Dashboard Preview" },
  { src: "/screenshots/Unifiedsearchmod.png.png", alt: "Mod Searcher" },
];

export default function Preview() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-white">
          Screenshots / Preview
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {screenshots.map((shot, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="overflow-hidden rounded-xl border border-gray-700 hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                className="w-full h-48 object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
