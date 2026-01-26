import { motion } from "framer-motion";

// IMPORT images (this is the key)
import dashboardImg from "../assets/dashboard.png";
import unifiedSearchImg from "../assets/unifiedsearchmod.png";

export default function Preview() {
  const screenshots = [
    {
      img: dashboardImg,
      title: "Dashboard"
    },
    {
      img: unifiedSearchImg,
      title: "Unified Search Mod"
    }
  ];

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Preview
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {screenshots.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden border border-gray-700"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 text-center bg-black/40">
                {item.title}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
