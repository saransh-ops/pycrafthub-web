import { useEffect, useState } from "react";

export default function FloatingSupport() {
  const [supportDone, setSupportDone] = useState(false);

  // Detect ?support=done in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("support") === "done") {
      setSupportDone(true);
    }
  }, []);

  return (
    <>
      {/* Floating Support Button */}
      {!supportDone && (
        <button
          onClick={() => {
            window.location.href =
              "https://docs.google.com/forms/d/e/1FAIpQLSd73db5Qa8nWX_JcJVIa5MnugfNpztW0Iu0QqmXnWE4Jf7mRA/viewform";
          }}
          className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-full shadow-lg font-semibold transition"
        >
          Support
        </button>
      )}

      {/* After returning from form */}
      {supportDone && (
        <div className="fixed bottom-6 right-6 z-50 w-[320px] bg-gray-900 border border-gray-700 rounded-xl shadow-2xl p-5 text-center">
          <p className="mb-4 font-semibold text-lg">
            Thanks for contacting PyCraftHub!
          </p>

          <a
            href="https://discord.gg/VUwgTcP3gq"
            target="_blank"
            rel="noreferrer"
            className="block bg-indigo-600 hover:bg-indigo-500 px-6 py-3 rounded-lg font-semibold mb-3 transition"
          >
            Join Discord
          </a>

          <button
            onClick={() => {
              window.history.replaceState(
                {},
                document.title,
                "/pycrafthub-web/"
              );
              setSupportDone(false);
            }}
            className="text-sm text-gray-400 hover:text-white underline"
          >
            Back to Home
          </button>
        </div>
      )}
    </>
  );
}
