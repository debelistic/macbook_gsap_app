import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import ProductViewer from "./components/ProductViewer.tsx";
import Showcase from "./components/Showcase.tsx";
import Performance from "./components/Peformance.tsx";
import Highlights from "./components/Highlights.tsx";
import Features from "./components/Features.tsx";
import Footer from "./components/Footer.tsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
      <main>
        <Navbar />
        <Hero />
        <ProductViewer />
        <Showcase />
        <Performance />
        <Highlights />
        <Features />
        <Footer />
      </main>
  )
}

export default App
