import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus, Icosahedron } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

const AnimatedSphere = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.2;
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={ref} args={[1.4, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#a855f7"
          attach="material"
          distort={0.5}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const FloatingTorus = ({ position, color }: { position: [number, number, number]; color: string }) => (
  <Float speed={2} rotationIntensity={2} floatIntensity={1.5}>
    <Torus args={[0.5, 0.18, 16, 64]} position={position}>
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.2} emissive={color} emissiveIntensity={0.3} />
    </Torus>
  </Float>
);

const FloatingIcosahedron = ({ position, color }: { position: [number, number, number]; color: string }) => (
  <Float speed={1.2} rotationIntensity={2.5} floatIntensity={2}>
    <Icosahedron args={[0.45, 0]} position={position}>
      <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} emissive={color} emissiveIntensity={0.4} wireframe />
    </Icosahedron>
  </Float>
);

export const Scene3D = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#a855f7" />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#22d3ee" />
        <pointLight position={[5, -5, 5]} intensity={0.6} color="#ec4899" />
        <AnimatedSphere />
        <FloatingTorus position={[-2.5, 1.5, -1]} color="#22d3ee" />
        <FloatingTorus position={[2.5, -1.5, -1]} color="#ec4899" />
        <FloatingIcosahedron position={[2.7, 1.8, 0]} color="#a855f7" />
        <FloatingIcosahedron position={[-2.7, -1.5, 0]} color="#22d3ee" />
      </Suspense>
    </Canvas>
  );
};
