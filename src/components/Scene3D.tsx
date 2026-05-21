import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import * as THREE from "three";

const CoreGlobe = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = elapsed * 0.12;
      meshRef.current.rotation.x = elapsed * 0.06;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = -elapsed * 0.08;
      pointsRef.current.rotation.z = elapsed * 0.04;
    }
  });

  // Procedural points on a spherical shell for the network node cloud
  const { positions } = useMemo(() => {
    const count = 180;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.6; // slightly larger than wireframe globe
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return { positions: pos };
  }, []);

  return (
    <group>
      {/* 1. Glowing wireframe core globe representing global data structures */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.25, 2]} />
        <meshStandardMaterial
          color="#a855f7"
          wireframe
          transparent
          opacity={0.65}
          metalness={0.9}
          roughness={0.1}
          emissive="#a855f7"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* 2. Sparking network node point cloud (distributed cloud database nodes) */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#38bdf8"
          size={0.065}
          sizeAttenuation
          transparent
          opacity={0.95}
        />
      </points>
    </group>
  );
};

// Orbital data stream packet
const DataOrbit = ({ radius, speed, rotation, color }: { radius: number; speed: number; rotation: [number, number, number]; color: string }) => {
  const packetRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (packetRef.current) {
      // Rotates the packet along the Z axis of the tilted orbit group
      packetRef.current.rotation.z = state.clock.elapsedTime * speed;
    }
  });

  return (
    <group rotation={rotation}>
      {/* Orbit Track ring */}
      <mesh>
        <torusGeometry args={[radius, 0.01, 8, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} />
      </mesh>

      {/* Orbiting data packet node */}
      <group ref={packetRef}>
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color={color} />
        </mesh>
        {/* Glow effect light */}
        <pointLight position={[radius, 0, 0]} intensity={0.8} color={color} distance={1.8} />
      </group>
    </group>
  );
};

export const Scene3D = () => {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          
          {/* Cyberpunk ambient point lights */}
          <pointLight position={[-5, 5, 5]} intensity={1.5} color="#38bdf8" />
          <pointLight position={[5, -5, -5]} intensity={1.2} color="#a855f7" />
          <pointLight position={[0, -3, 3]} intensity={0.8} color="#ec4899" />

          {/* Floating animated components */}
          <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
            <CoreGlobe />
            
            {/* Tilted neon data packet orbits */}
            <DataOrbit radius={1.9} speed={1.1} rotation={[Math.PI / 4, Math.PI / 4, 0]} color="#38bdf8" />
            <DataOrbit radius={2.1} speed={-0.8} rotation={[Math.PI / 3, -Math.PI / 4, 0]} color="#ec4899" />
            <DataOrbit radius={1.7} speed={1.4} rotation={[-Math.PI / 6, Math.PI / 3, 0]} color="#a855f7" />
          </Float>

          {/* Interactive controls */}
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            enableDamping
            dampingFactor={0.05}
            rotateSpeed={0.8}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
