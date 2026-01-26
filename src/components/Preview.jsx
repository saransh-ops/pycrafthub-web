import { motion } from "framer-motion";

// Replace these with your actual screenshots later
const screenshots = [
  {
    src: `${import.meta.env.BASE_URL}screenshots/dashboard.png`,
    alt: "Dashboard"
  },
  {
    src: `${import.meta.env.BASE_URL}screenshots/unifiedsearchmod.png`,
    alt: "Unified Search Mod"
  }
];

export default function Preview() {
  return (
    <section className="py-20 bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-10">
        Preview
      </h2>

      <div className="flex gap-6 justify-center">
        {screenshots.map((img, i) => (
          <div key={i} className="border rounded-xl p-2">
            <img
              src={img.src}
              alt={img.alt}
              className="w-96 rounded-lg"
            />
            <p className="text-center mt-2">{img.alt}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
