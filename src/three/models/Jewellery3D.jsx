import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Ad 05: Haute Joaillerie Solitaire Diamond Ring & Interlocking Champagne Gold Halo
 * with faceted prism refraction and diamond-dust starfield.
 */
export function Jewellery3D() {
  const mainGroup = useRef();
  const outerRing = useRef();
  const sparklesRef = useRef();

  const sparklePos = useMemo(() => {
    const count = 480;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.0 + Math.random() * 2.6;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (mainGroup.current) {
      mainGroup.current.rotation.y = t * 0.45;
      mainGroup.current.rotation.x = 0.35 + Math.sin(t * 0.6) * 0.14;
      mainGroup.current.position.y = Math.sin(t * 1.1) * 0.14;
    }
    if (outerRing.current) {
      outerRing.current.rotation.z = -t * 0.28;
      outerRing.current.rotation.x = Math.PI * 0.32 + Math.cos(t * 0.5) * 0.1;
    }
    if (sparklesRef.current) {
      sparklesRef.current.rotation.y = -t * 0.12;
      sparklesRef.current.rotation.z = t * 0.08;
    }
  });

  return (
    <group position={[-2.35, -0.35, 0]}>
      <pointLight position={[3, 4, 4]} intensity={65} color="#ffffff" />
      <pointLight position={[-3, -2, 3]} intensity={42} color="#e2b96f" />
      <pointLight position={[0, 2, -3]} intensity={35} color="#bae6fd" />

      <group ref={mainGroup} scale={0.95}>
        {/* 18k Rose/Champagne Gold Band */}
        <mesh>
          <torusGeometry args={[1.45, 0.15, 32, 128]} />
          <meshStandardMaterial color="#e8c37d" metalness={0.98} roughness={0.08} />
        </mesh>

        {/* Pave Accent Diamonds along the Band */}
        {Array.from({ length: 14 }, (_, i) => {
          const angle = -0.95 + (i / 13) * 1.9 + Math.PI / 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.56, Math.sin(angle) * 1.56, 0]}
              scale={0.07}
            >
              <octahedronGeometry args={[1, 0]} />
              <meshPhysicalMaterial
                color="#ffffff"
                metalness={0.1}
                roughness={0.02}
                ior={2.41}
                transmission={0.85}
                clearcoat={1}
              />
            </mesh>
          );
        })}

        {/* Cathedral Prong Setting */}
        <group position={[0, 1.62, 0]}>
          {[0, 1, 2, 3].map((p) => {
            const a = (p * Math.PI) / 2 + Math.PI / 4;
            return (
              <mesh key={p} position={[Math.cos(a) * 0.34, 0.15, Math.sin(a) * 0.34]}>
                <cylinderGeometry args={[0.04, 0.05, 0.55, 16]} />
                <meshStandardMaterial color="#f5d592" metalness={0.98} roughness={0.08} />
              </mesh>
            );
          })}

          {/* Center VVS1 Faceted Brilliant Diamond */}
          <mesh position={[0, 0.32, 0]} rotation={[0, Math.PI / 8, 0]}>
            <octahedronGeometry args={[0.62, 1]} />
            <meshPhysicalMaterial
              color="#f8fafc"
              emissive="#dbeafe"
              emissiveIntensity={0.22}
              metalness={0.08}
              roughness={0.01}
              transmission={0.95}
              ior={2.42}
              thickness={1.6}
              clearcoat={1}
            />
          </mesh>
        </group>
      </group>

      {/* Interlocking Floating Champagne Gold Orbit */}
      <mesh ref={outerRing}>
        <torusGeometry args={[2.65, 0.025, 24, 140]} />
        <meshStandardMaterial color="#e2b96f" metalness={0.96} roughness={0.12} />
      </mesh>

      {/* Diamond Dust Sparkles */}
      <points ref={sparklesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={sparklePos.length / 3}
            array={sparklePos}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ffffff"
          size={0.065}
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
