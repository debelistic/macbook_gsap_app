import { PresentationControls } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
// @ts-ignore
import { Model as Macbook14 } from "../models/Macbook-14"
// @ts-ignore
import { Model as Macbook16 } from "../models/Macbook-16"
import { useGSAP } from "@gsap/react";

const ANIMATION_DURATION = 1;
const OFFSET_DISTANCE = 5;


const fadeMeshes = (group: THREE.Group | null, opacity: number) => {
  if (!group) return;

  group.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      // const material = mesh.material as THREE.Material;
      // material.transparent = true;
      // gsap.to(material, {
      //   opacity,
      //   duration: ANIMATION_DURATION,
      // })
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

      materials.forEach((material) => {
        material.transparent = true;
        gsap.to(material, {
          opacity,
          duration: ANIMATION_DURATION,
        })
      })
    }
  })
}

const moveGroup = (group: THREE.Group | null, x: number) => {
  if (!group) return;

  gsap.to(group.position, {
    x,
    duration: ANIMATION_DURATION,
  })
}

const ModelSwitcher = ({ scale, isMobile }: { scale: number, isMobile: boolean }) => {

  const smallMacbookRef = useRef<THREE.Group>(null);
  const largeMacbookRef = useRef<THREE.Group>(null);

  const showLargeMacbook = scale === 0.08 || scale === 0.05;

  useGSAP(() => {
    if (showLargeMacbook) {
      moveGroup(smallMacbookRef.current, -OFFSET_DISTANCE);
      moveGroup(largeMacbookRef.current, 0);

      fadeMeshes(smallMacbookRef.current, 0);
      fadeMeshes(largeMacbookRef.current, 1)
    } else {
      moveGroup(smallMacbookRef.current, 0);
      moveGroup(largeMacbookRef.current, OFFSET_DISTANCE);

      fadeMeshes(smallMacbookRef.current, 1);
      fadeMeshes(largeMacbookRef.current, 0)
    }
   
  }, [scale])

  const controlsConfig = {
    snap: true,
    speed: 2,
    zoom: 1,
    polar: [-Math.PI, Math.PI] as [number, number],
    azimuth: [-Infinity, Infinity] as [number, number],
    config: {mass: 1, tension: 0, friction: 26}
  }
    
  return (
      <>
        <PresentationControls {...controlsConfig}>
          <group ref={largeMacbookRef}>
            <Macbook16 scale={isMobile ? 0.05 : 0.08} />
          </group>
        </PresentationControls>

        <PresentationControls {...controlsConfig}>
          <group ref={smallMacbookRef}>
            <Macbook14 scale={isMobile ? 0.03 : 0.06} />
          </group>
        </PresentationControls>
      </>
  )
}

export default ModelSwitcher
