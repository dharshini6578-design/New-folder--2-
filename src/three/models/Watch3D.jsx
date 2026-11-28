import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * Ad 08: 360-Degree Rotating Swiss Mechanical Tourbillon Wristwatch
 * with skeletonized front dial, sweeping hands, AND sapphire exhibition caseback rotor.
 */
export function Watch3D() {
  const watchRef = useRef();
  const gear1Ref = useRef();
  const gear2Ref = useRef();
  const rotorRef = useRef();
  const secondHandRef = useRef();
  const minuteHandRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (watchRef.current) {
      // Continuous smooth 360-degree showcase rotation
      watchRef.current.rotation.y = t * 0.72;
      watchRef.current.rotation.x = 0.2 + Math.sin(t * 0.5) * 0.12;
      watchRef.current.position.y = Math.sin(t * 1.1) * 0.1;
    }
    if (gear1Ref.current) gear1Ref.current.rotation.z = t * 1.4;
    if (gear2Ref.current) gear2Ref.current.rotation.z = -t * 2.1;
    if (rotorRef.current) rotorRef.current.rotation.z = t * 1.6;
    if (secondHandRef.current) secondHandRef.current.rotation.z = -t * 1.05;
    if (minuteHandRef.current) minuteHandRef.current.rotation.z = -t * 0.15 - 0.8;
  });

  return (
    <group position={[2.25, 0, 0]}>
      <pointLight position={[3, 3, 4]} intensity={58} color="#2dd4bf" />
      <pointLight position={[-3, 2, -3]} intensity={48} color="#e2e8f0" />
      <spotLight position={[0, 5, 4]} intensity={78} angle={0.45} penumbra={0.8} color="#ffffff" />

      <group ref={watchRef} scale={0.94}>
        {/* Brushed Titanium Case Body */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.62, 1.68, 0.42, 48]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.18} />
        </mesh>

        {/* Polished Tachymeter Bezel */}
        <mesh position={[0, 0, 0.19]}>
          <torusGeometry args={[1.48, 0.13, 24, 64]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.98} roughness={0.08} />
        </mesh>

        {/* Deep Skeletonized Dial Plate */}
        <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.38, 1.38, 0.04, 48]} />
          <meshStandardMaterial color="#060b10" metalness={0.7} roughness={0.35} />
        </mesh>

        {/* Exposed Rotating Tourbillon Gears */}
        <group ref={gear1Ref} position={[-0.36, -0.25, 0.17]}>
          <mesh>
            <torusGeometry args={[0.38, 0.045, 12, 24]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.95} roughness={0.15} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.76, 0.06, 0.03]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.95} roughness={0.15} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.76, 0.06, 0.03]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.95} roughness={0.15} />
          </mesh>
        </group>

        <group ref={gear2Ref} position={[0.42, 0.3, 0.17]}>
          <mesh>
            <torusGeometry args={[0.28, 0.04, 12, 20]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.96} roughness={0.12} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.56, 0.05, 0.03]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.96} roughness={0.12} />
          </mesh>
        </group>

        {/* 12 Luminous Hour Indices */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * Math.PI * 2) / 12;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.18, Math.sin(angle) * 1.18, 0.18]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[i % 3 === 0 ? 0.18 : 0.1, 0.045, 0.03]} />
              <meshStandardMaterial color="#2dd4bf" emissive="#2dd4bf" emissiveIntensity={0.8} />
            </mesh>
          );
        })}

        {/* Minute Hand */}
        <group ref={minuteHandRef} position={[0, 0, 0.22]}>
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[0.06, 0.95, 0.02]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>

        {/* Sweeping Teal Second Hand */}
        <group ref={secondHandRef} position={[0, 0, 0.25]}>
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[0.025, 1.15, 0.02]} />
            <meshStandardMaterial color="#2dd4bf" emissive="#2dd4bf" emissiveIntensity={1} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.04, 24]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.95} roughness={0.1} />
          </mesh>
        </group>

        {/* Rear Sapphire Exhibition Caseback & Spinning Gold Winding Rotor (visible during 360° turn) */}
        <mesh position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.38, 1.38, 0.04, 48]} />
          <meshStandardMaterial color="#0b131b" metalness={0.8} roughness={0.22} />
        </mesh>
        <group ref={rotorRef} position={[0, 0, -0.24]}>
          <mesh rotation={[0, Math.PI, 0]}>
            <torusGeometry args={[0.85, 0.08, 12, 32, Math.PI]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.96} roughness={0.12} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.16, 0.16, 0.06, 20]} />
            <meshStandardMaterial color="#2dd4bf" emissive="#2dd4bf" emissiveIntensity={0.6} />
          </mesh>
        </group>

        {/* Knurled Winding Crown */}
        <mesh position={[1.76, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.18, 0.18, 0.24, 18]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.96} roughness={0.18} />
        </mesh>

        {/* Top & Bottom Titanium Strap Links */}
        {[-1, 1].map((dir) => (
          <group key={dir}>
            {[0, 1, 2].map((seg) => (
              <mesh key={seg} position={[0, dir * (1.82 + seg * 0.44), -0.06 - seg * 0.06]}>
                <boxGeometry args={[1.38 - seg * 0.06, 0.38, 0.14]} />
                <meshStandardMaterial
                  color={seg % 2 === 0 ? '#1e293b' : '#475569'}
                  metalness={0.88}
                  roughness={0.22}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}
