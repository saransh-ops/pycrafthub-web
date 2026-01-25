export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/60 backdrop-blur border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="font-bold text-lg">PyCraftHub</h1>
        <a
          href="https://github.com/saransh-ops/PyCraftHub"
          className="text-sm text-gray-300 hover:text-white"
        >
          GitHub
        </a>
      </div>
    </nav>
  );
}
