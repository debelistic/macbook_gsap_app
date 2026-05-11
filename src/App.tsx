import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import ProductViewer from "./components/ProductViewer.tsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
      <div>
        <Navbar />
        <Hero />
        <ProductViewer />
      </div>
  )
}

export default App
