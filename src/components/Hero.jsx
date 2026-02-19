import { Download, Github, LifeBuoy, MessageCircle } from "lucide-react";
import "./hero-bg.css";

export default function Hero() {
  return (
    <section className="hero-bg min-h-screen flex items-center justify-center text-center px-6">
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
          PyCraftHub
        </h1>
        <p className="text-gray-300 text-lg mb-10">
          A powerful open-source Minecraft server manager built for speed,
          control, and simplicity.
        </p>
        {/* MID PAGE ACTION BUTTONS */}
        <div className="flex flex-wrap gap-6 justify-center">
          {/* Download - MediaFire */}
          <a
            href="https://www.mediafire.com/file/rvr3do16tpt2xjs/PyCraftHub-Setup-v3.0.exe/file"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-600 hover:bg-green-500 px-6 py-3 rounded-xl font-semibold transition-transform hover:scale-110"
          >
            <Download size={20} />
            Download
          </a>
          
          {/* GitHub */}
          <a
            href="https://github.com/saransh-ops/PyCraftHub"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-6 py-3 rounded-xl font-semibold transition-transform hover:scale-110"
          >
            <Github size={20} />
            GitHub
          </a>
          
          {/* Support */}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSd73db5Qa8nWX_JcJVIa5MnugfNpztW0Iu0QqmXnWE4Jf7mRA/viewform"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold transition-transform hover:scale-110"
          >
            <LifeBuoy size={20} />
            Support
          </a>
          
          {/* Discord */}
          <a
            href="https://discord.gg/VUwgTcP3gq"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-6 py-3 rounded-xl font-semibold transition-transform hover:scale-110"
          >
            <MessageCircle size={20} />
            Discord
          </a>
        </div>
      </div>
    </section>
  );
}