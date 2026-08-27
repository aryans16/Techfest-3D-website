import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { TechCore } from './models/TechCore';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SceneContent = () => {
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!groupRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#overlay-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    tl.to(groupRef.current.position, {
      x: 3.5,
      y: -1,
      z: 2,
      ease: 'power2.inOut',
    })
    .to(groupRef.current.position, {
      x: -3.5,
      y: 1,
      z: -1,
      ease: 'power2.inOut',
    })
    .to(groupRef.current.position, {
      x: 0,
      y: 0,
      z: 4,
      ease: 'power2.inOut',
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <group ref={groupRef}>
      <TechCore />
    </group>
  );
};

export function Scene() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#030014']} />
        
        {/* Sci-Fi Lighting */}
        <ambientLight intensity={0.4} color="#ffffff" />
        <directionalLight position={[10, 10, 10]} intensity={1.5} color="#4f46e5" />
        <pointLight position={[-10, -10, -10]} intensity={2} color="#06b6d4" />
        <pointLight position={[0, 5, -5]} intensity={1.5} color="#ec4899" />
        
        {/* Starry Background */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={1} fade speed={1.5} />
        
        <SceneContent />
      </Canvas>
    </div>
  );
}
