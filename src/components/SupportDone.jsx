import { useEffect, useState } from "react";

export default function SupportDone() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("support") === "done") {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-center justify-center">
      <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-8 max-w-md text-center">
        <h2 className="text-2xl font-bold text-green-400 mb-3">
          Support Request Sent ✅
        </h2>

        <p className="text-gray-300 mb-6">
          Thanks for contacting PyCraftHub support.  
          You can also join Discord for updates & feature suggestions.
        </p>

        <div className="flex flex-col gap-3">
          <a
            href="https://discord.gg/VUwgTcP3gq"
            className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg font-semibold"
          >
            Join Discord
          </a>

          <a
            href="https://saransh-ops.github.io/pycrafthub-web/"
            className="text-gray-400 hover:text-white text-sm"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
