import { useRef } from "react";
import { performanceImages, performanceImgPositions } from "../constants"
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

type LeftOrRight = {
  left?: string;
  right?: string;
  bottom?: string;
  scale?: string;
  transform?: string;
}

const Performance = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" })
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const sectionElement = sectionRef.current;
    if (!sectionElement) return;

    // text animation
    gsap.fromTo(
      ".content p",
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        ease: "power1.out",
        scrollTrigger: {
          trigger: ".content p",
          start: "top bottom",
          end: "top center",
          scrub: true,
          invalidateOnRefresh: true,
        }
      }
    )

    if (isMobile) return;

    // image positioning timeline
    const tl = gsap.timeline({
      defaults: {
        duration: 2,
        ease: "power1.inOut",
        overwrite: "auto",
      },
      scrollTrigger: {
        trigger: sectionElement,
        start: "top bottom",
        end: "center center",
        scrub: 1,
        invalidateOnRefresh: true,
      }
    })

    // position each performance image
    performanceImgPositions.forEach((imgPos) => {
      if (imgPos.id === "p5") return

      const selector = `.${imgPos.id}`

      const vars: LeftOrRight = {}

      if (typeof imgPos.left === "number") vars.left = `${imgPos.left}%`
      if (typeof imgPos.right === "number") vars.right = `${imgPos.right}%`
      if (typeof imgPos.bottom === "number") vars.bottom = `${imgPos.bottom}%`

      if (imgPos.transform) vars.transform = imgPos.transform;

      tl.to(selector, vars, 0)
    })
    


    
  }, { scope: sectionRef, dependencies: [isMobile]})
  
  return (
    <section id="performance" ref={sectionRef}>
      <h2>Next-level graphics performance. Game on.</h2>

      <div className="wrapper">
        {
          performanceImages.map(({ id, src }) => (
            <img className={id} src={src} key={id} alt={id} />
          ))
        }
      </div>


      <div className="content">
        <p>
                    Run graphics-intensive workflows with a responsiveness that keeps up
                    with your imagination. The M4 family of chips features a GPU with a
                    second-generation hardware-accelerated ray tracing engine that renders
                    images faster, so{" "}
                    <span className="text-white">
            gaming feels more immersive and realistic than ever.
          </span>{" "}
                    And Dynamic Caching optimizes fast on-chip memory to dramatically
                    increase average GPU utilization — driving a huge performance boost
                    for the most demanding pro apps and games.
                </p>
      </div>
    </section>
  )
}

export default Performance
