import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, TorusKnot, Icosahedron, Sphere, MeshTransmissionMaterial, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

export function TechCore() {
  const coreRef = useRef<THREE.Mesh>(null);
  const glassRef = useRef<THREE.Mesh>(null);
  const knot1Ref = useRef<THREE.Mesh>(null);
  const knot2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    // Individual component continuous rotations
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.5;
      coreRef.current.rotation.x -= delta * 0.5;
    }
    if (glassRef.current) {
      glassRef.current.rotation.y += delta * 0.2;
      glassRef.current.rotation.z += delta * 0.1;
    }
    if (knot1Ref.current) {
      knot1Ref.current.rotation.x += delta * 0.4;
      knot1Ref.current.rotation.y += delta * 0.6;
    }
    if (knot2Ref.current) {
      knot2Ref.current.rotation.y -= delta * 0.5;
      knot2Ref.current.rotation.z -= delta * 0.3;
    }
  });

  return (
    <PresentationControls
      global={false} // Only interact when hovering over the object
      cursor={true} // Changes cursor to grab hand
      snap={true} // Smoothly springs back to center when released
      speed={2} // Rotation speed
      zoom={1.1} // Slightly zooms in when grabbed
      rotation={[0, 0, 0]}
      polar={[-Math.PI, Math.PI]} // Allow full vertical rotation
      azimuth={[-Infinity, Infinity]} // Allow infinite horizontal rotation
      config={{ mass: 1, tension: 170, friction: 26 }} // Smooth spring physics
    >
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.5}>
        
        {/* Deep Inner Glowing Energy Core */}
        <Sphere ref={coreRef} args={[0.8, 32, 32]}>
          <meshBasicMaterial color="#ffffff" />
        </Sphere>

        {/* Crystalline Glass Shell */}
        <Icosahedron ref={glassRef} args={[1.5, 0]} scale={1}>
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={2}
            chromaticAberration={0.5}
            anisotropy={0.2}
            distortion={0.3}
            distortionScale={0.2}
            temporalDistortion={0.1}
            clearcoat={1}
            attenuationDistance={1}
            attenuationColor="#4f46e5"
            color="#4f46e5"
          />
        </Icosahedron>

        {/* Outer Quantum Field - Knot 1 */}
        <TorusKnot ref={knot1Ref} args={[2.2, 0.03, 200, 16, 2, 3]}>
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={1.5}
            wireframe
            transparent
            opacity={0.6}
          />
        </TorusKnot>

        {/* Outer Quantum Field - Knot 2 */}
        <TorusKnot ref={knot2Ref} args={[2.5, 0.015, 200, 16, 3, 4]}>
          <meshStandardMaterial
            color="#ec4899"
            emissive="#ec4899"
            emissiveIntensity={2}
            transparent
            opacity={0.8}
          />
        </TorusKnot>

        {/* Ambient Floating Energy Particles */}
        <Sparkles 
          count={400} 
          scale={8} 
          size={3} 
          speed={0.4} 
          opacity={0.5} 
          color="#a855f7" 
        />
        <Sparkles 
          count={200} 
          scale={6} 
          size={5} 
          speed={0.6} 
          opacity={0.8} 
          color="#06b6d4" 
        />
        
      </Float>
    </PresentationControls>
  );
}
