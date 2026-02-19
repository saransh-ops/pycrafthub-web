import { Github, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p>© 2026 PyCraftHub | Built with React & TailwindCSS</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="https://github.com/saransh-ops/PyCraftHub" target="_blank" rel="noreferrer">
            <Github className="hover:text-purple-500 transition" />
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noreferrer">
            <Twitter className="hover:text-purple-500 transition" />
          </a>
        </div>
      </div>
    </footer>
  );
}
