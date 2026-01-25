import { motion } from "framer-motion";

const features = [
  "Start & Stop Servers Easily",
  "Automatic Backups",
  "Mod & Plugin Management",
  "Clean Dashboard UI",
];

export default function Features() {
  return (
    <section className="py-20 bg-gray-950">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Features</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="p-6 bg-black border border-gray-800 rounded-xl"
            >
              {f}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
