import { motion } from "framer-motion";
import {
  Server,
  Zap,
  Shield,
  Cpu,
  Database,
  Activity,
  Cloud,
  Github
} from "lucide-react";

const features = [
  {
    icon: <Server size={28} />,
    title: "Multi-Server Management",
    desc: "Manage multiple Minecraft servers from a single dashboard."
  },
  {
    icon: <Zap size={28} />,
    title: "Fast Controls",
    desc: "Start, stop, and restart servers instantly with optimized commands."
  },
  {
    icon: <Shield size={28} />,
    title: "Secure Config",
    desc: "Protect your server configs with safe defaults and isolation."
  },
  {
    icon: <Cpu size={28} />,
    title: "Low Resource Usage",
    desc: "Designed to run smoothly even on low-end systems."
  },
  {
    icon: <Database size={28} />,
    title: "Automatic Backups",
    desc: "Never lose data with scheduled and manual backups."
  },
  {
    icon: <Activity size={28} />,
    title: "Live Monitoring",
    desc: "Track server performance and status in real time."
  },
  {
    icon: <Cloud size={28} />,
    title: "Future Cloud Ready",
    desc: "Built with scalability in mind for cloud deployments."
  },
  {
    icon: <Github size={28} />,
    title: "Open Source",
    desc: "Fully open-source and community driven on GitHub."
  }
];

export default function Features() {
  return (
    <section className="py-24 px-6 bg-black">
      <h2 className="text-4xl font-bold text-center mb-14">
        Powerful Features
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.06 }}
            className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 hover:border-green-500 transition"
          >
            <div className="text-green-500 mb-4">{f.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-400 text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
