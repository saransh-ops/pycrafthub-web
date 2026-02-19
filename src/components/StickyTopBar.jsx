import { useEffect, useState } from "react";
import { Download, Github, MessageCircle } from "lucide-react";

export default function StickyTopBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 120);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed top-0 left-0 w-full z-[9999] bg-black/80 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        <span className="font-bold text-lg">PyCraftHub</span>
        <div className="flex gap-3">
          {/* Download - MediaFire */}
          <a
            href="https://www.mediafire.com/file/rvr3do16tpt2xjs/PyCraftHub-Setup-v3.0.exe/file"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-green-600 hover:bg-green-500 transition"
          >
            <Download size={18} />
            Download
          </a>
          
          {/* GitHub */}
          <a
            href="https://github.com/saransh-ops/PyCraftHub"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-zinc-800 hover:bg-zinc-700 transition"
          >
            <Github size={18} />
            GitHub
          </a>
          
          {/* Support */}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSd73db5Qa8nWX_JcJVIa5MnugfNpztW0Iu0QqmXnWE4Jf7mRA/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 transition"
          >
            <MessageCircle size={18} />
            Support
          </a>
          
          {/* Discord */}
          <a
            href="https://discord.gg/VUwgTcP3gq"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 transition"
          >
            <img
              src="/pycrafthub-web/discord.svg"
              alt="Discord"
              className="w-4 h-4"
            />
            Discord
          </a>
        </div>
      </div>
    </div>
  );
}