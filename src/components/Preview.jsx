import { motion } from "framer-motion";

export default function Preview() {
  const screenshots = [
    {
      src: "screenshots/dashboard.png",
      title: "Dashboard"
    },
    {
      src: "screenshots/Unifiedsearchmod.png",
      title: "Unified Search Mod"
    }
  ];

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          Preview
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {screenshots.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden border border-gray-700 hover:scale-105 transition-transform"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 text-center bg-black/40">
                <p className="text-lg font-medium">{img.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
