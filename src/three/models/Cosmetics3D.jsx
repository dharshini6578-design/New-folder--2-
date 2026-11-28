import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * Ad 07: Luxury Botanical Cellular Serum Dropper Bottle, Cream Jar & Zero-Gravity Pearls
 */
export function Cosmetics3D() {
  const bottleRef = useRef();
  const jarRef = useRef();
  const pearlsRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (bottleRef.current) {
      bottleRef.current.rotation.y = Math.sin(t * 0.55) * 0.5 + t * 0.25;
      bottleRef.current.position.y = 0.05 + Math.sin(t * 1.1) * 0.16;
    }
    if (jarRef.current) {
      jarRef.current.rotation.y = -t * 0.35;
      jarRef.current.position.y = -0.85 + Math.cos(t * 1.3) * 0.12;
    }
    if (pearlsRef.current) {
      pearlsRef.current.rotation.y = t * 0.22;
      pearlsRef.current.children.forEach((child, idx) => {
        child.position.y += Math.sin(t * 1.6 + idx * 1.1) * 0.0025;
      });
    }
  });

  return (
    <group position={[-2.25, -0.18, 0]}>
      <pointLight position={[3, 3, 4]} intensity={50} color="#fbcfe8" />
      <pointLight position={[-3, -1, 3]} intensity={38} color="#f472b6" />
      <spotLight position={[0, 6, 2]} intensity={65} angle={0.5} penumbra={1} color="#fff1f2" />

      {/* Main Frosted Glass Dropper Serum Bottle */}
      <group ref={bottleRef} position={[-0.25, 0.1, 0]} rotation={[0.06, 0, -0.06]} scale={0.98}>
        {/* Frosted Rose Glass Body */}
        <mesh>
          <cylinderGeometry args={[0.78, 0.82, 2.15, 48]} />
          <meshPhysicalMaterial
            color="#fdf2f8"
            metalness={0.05}
            roughness={0.22}
            transmission={0.86}
            thickness={1.2}
            ior={1.48}
            clearcoat={0.9}
          />
        </mesh>

        {/* Inner Luminous Botanical Elixir */}
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.64, 0.68, 1.72, 40]} />
          <meshStandardMaterial
            color="#f472b6"
            emissive="#db2777"
            emissiveIntensity={0.45}
            roughness={0.18}
            transparent
            opacity={0.88}
          />
        </mesh>

        {/* Rose-Gold Metallic Collar */}
        <mesh position={[0, 1.24, 0]}>
          <cylinderGeometry args={[0.38, 0.42, 0.36, 36]} />
          <meshStandardMaterial color="#f5b8a8" metalness={0.95} roughness={0.12} />
        </mesh>

        {/* Soft-Touch Dropper Bulb */}
        <mesh position={[0, 1.68, 0]}>
          <capsuleGeometry args={[0.24, 0.42, 16, 32]} />
          <meshStandardMaterial color="#fce7f3" metalness={0.1} roughness={0.45} />
        </mesh>
      </group>

      {/* Secondary Sculptural Cream Jar */}
      <group ref={jarRef} position={[1.45, -0.85, 0.55]} rotation={[0.15, 0.3, 0]}>
        <mesh>
          <cylinderGeometry args={[0.72, 0.68, 0.65, 40]} />
          <meshPhysicalMaterial
            color="#fce7f3"
            metalness={0.15}
            roughness={0.18}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.74, 0.74, 0.16, 40]} />
          <meshStandardMaterial color="#f5b8a8" metalness={0.94} roughness={0.14} />
        </mesh>
      </group>

      {/* Zero-Gravity Iridescent Serum Pearls */}
      <group ref={pearlsRef}>
        {[
          [-1.8, 1.4, 0.4, 0.24],
          [-1.45, -1.2, 0.8, 0.16],
          [1.8, 1.3, -0.3, 0.22],
          [2.1, 0.2, 0.6, 0.14],
          [-0.5, 2.2, -0.5, 0.18],
          [0.9, -1.8, -0.4, 0.15],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[r, 32, 32]} />
            <meshPhysicalMaterial
              color="#fbcfe8"
              emissive="#f472b6"
              emissiveIntensity={0.25}
              metalness={0.25}
              roughness={0.06}
              clearcoat={1}
              ior={1.45}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
