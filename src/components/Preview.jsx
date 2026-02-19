import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import dashboard from "../assets/dashboard.png";
import unifiedSearch from "../assets/unifiedsearchmod.png";

const screenshots = [
  { img: dashboard, title: "Dashboard" },
  { img: unifiedSearch, title: "Unified Search Mod" },
];

export default function Preview() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % screenshots.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrent((current + 1) % screenshots.length);
  const prevSlide = () => setCurrent((current - 1 + screenshots.length) % screenshots.length);

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Preview</h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-xl border border-gray-700 max-w-3xl mx-auto"
        >
          <motion.img
            src={screenshots[current].img}
            alt={screenshots[current].title}
            className="w-full h-96 object-cover cursor-zoom-in"
            whileHover={{ scale: 1.05 }}
          />
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/40 px-4 py-2 rounded-lg">
            {screenshots[current].title}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full hover:bg-black/70"
          >
            &#10094;
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full hover:bg-black/70"
          >
            &#10095;
          </button>
        </motion.div>
      </div>
    </section>
  );
}
