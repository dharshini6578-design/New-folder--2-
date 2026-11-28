import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Ad 03: Luxury Crystal Perfume Flacon with golden elixir core
 * and 700+ rising glowing amber mist particles.
 */
export function Perfume3D() {
  const bottleRef = useRef();
  const mistRef = useRef();
  const haloRef = useRef();

  const particlePositions = useMemo(() => {
    const count = 750;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.2 + Math.random() * 3.4;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (bottleRef.current) {
      bottleRef.current.rotation.y = t * 0.38;
      bottleRef.current.rotation.z = Math.sin(t * 0.7) * 0.04;
      bottleRef.current.position.y = -0.15 + Math.sin(t * 1.2) * 0.14;
    }
    if (mistRef.current) {
      mistRef.current.rotation.y = -t * 0.15;
      const pos = mistRef.current.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) + 0.014;
        if (y > 3.25) y = -3.25;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.18;
      haloRef.current.scale.setScalar(1 + Math.sin(t * 1.6) * 0.04);
    }
  });

  return (
    <group position={[0.15, -0.22, 0]}>
      <pointLight position={[2.5, 3, 4]} intensity={55} color="#fbbf24" />
      <pointLight position={[-3, -2, 2.5]} intensity={36} color="#f59e0b" />
      <spotLight position={[0, 6, 1]} intensity={80} angle={0.5} penumbra={1} color="#fef3c7" />

      <group ref={bottleRef} scale={0.96}>
        {/* Outer Cut-Crystal Flacon */}
        <mesh>
          <boxGeometry args={[2.15, 2.55, 1.15]} />
          <meshPhysicalMaterial
            color="#fff7ed"
            metalness={0.05}
            roughness={0.04}
            transmission={0.92}
            thickness={1.4}
            ior={1.55}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>

        {/* Inner Golden Elixir Core */}
        <mesh position={[0, -0.08, 0]}>
          <boxGeometry args={[1.76, 2.05, 0.82]} />
          <meshPhysicalMaterial
            color="#d97706"
            emissive="#b45309"
            emissiveIntensity={0.55}
            metalness={0.18}
            roughness={0.12}
            transparent
            opacity={0.86}
          />
        </mesh>

        {/* Brushed Gold Label Plaque */}
        <mesh position={[0, 0.05, 0.59]}>
          <boxGeometry args={[1.25, 1.15, 0.03]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.05, 0.61]}>
          <boxGeometry args={[1.08, 0.98, 0.02]} />
          <meshStandardMaterial color="#120c05" metalness={0.5} roughness={0.3} />
        </mesh>

        {/* Neck Collar */}
        <mesh position={[0, 1.48, 0]}>
          <cylinderGeometry args={[0.36, 0.42, 0.42, 32]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.96} roughness={0.14} />
        </mesh>

        {/* Sculpted Faceted Gold Cap */}
        <mesh position={[0, 2.08, 0]}>
          <cylinderGeometry args={[0.58, 0.52, 0.84, 8]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>

      {/* Luminous Halo Ring */}
      <mesh ref={haloRef} position={[0, 0, -1.2]}>
        <torusGeometry args={[2.75, 0.02, 16, 120]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.45} />
      </mesh>

      {/* Glowing Amber Mist Particles */}
      <points ref={mistRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#fcd34d"
          size={0.075}
          transparent
          opacity={0.82}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
