import SupportDone from "./components/SupportDone";
import StickyTopBar from "./components/StickyTopBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Preview from "./components/Preview.jsx";
import SeoContent from "./components/SeoContent";

export default function App() {
  return (
    <div className="bg-black text-white">
      <SupportDone />
      <StickyTopBar />
      <Navbar />
      <Hero />
      <Features />
      <Preview />
      <SeoContent />
      <Footer />
    </div>
  );
}
