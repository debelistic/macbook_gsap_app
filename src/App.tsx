import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import ProductViewer from "./components/ProductViewer.tsx";
import Showcase from "./components/Showcase.tsx";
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
      </main>
  )
}

export default App
