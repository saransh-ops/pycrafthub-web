import { motion } from "framer-motion";

const features = [
  "Start & Stop Servers Easily",
  "Automatic Backups",
  "Mod & Plugin Management",
  "Clean Dashboard UI",
  "Real-time Server Logs",
  "User Authentication System",
  "Cross-platform Support",
];

export default function Features() {
  return (
    <section className="py-20 bg-gray-950">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Features
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="p-6 bg-black border border-gray-800 rounded-xl hover:scale-105 hover:shadow-lg transition-all duration-300"
            >
              {feature}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
