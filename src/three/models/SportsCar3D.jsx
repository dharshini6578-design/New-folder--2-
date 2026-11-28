import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Ad 06: 3D Sculpted Luxury Sports Coupe with spinning alloy wheels,
 * glowing LED light-blades, aerodynamic airflow ribbons, and dynamic camera sweep.
 */
export function SportsCar3D() {
  const stageRef = useRef();
  const carRef = useRef();
  const wheelsRef = useRef([]);
  const streaksRef = useRef();

  const streakPositions = useMemo(() => {
    const count = 260;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = -0.8 + Math.random() * 2.6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 7;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Dynamic commercial camera choreography sweeping around the 3D sports car
    if (stageRef.current) {
      const sweep = Math.sin(t * 0.42);
      stageRef.current.rotation.y = -0.58 + sweep * 0.62;
      stageRef.current.rotation.x = 0.08 + Math.cos(t * 0.55) * 0.06;
      stageRef.current.position.z = Math.sin(t * 0.38) * 0.65;
    }

    // Subtle suspension pitch & roll
    if (carRef.current) {
      carRef.current.position.y = -0.35 + Math.sin(t * 3.2) * 0.015;
    }

    // High-speed wheel rotation
    wheelsRef.current.forEach((wheel) => {
      if (wheel) wheel.rotation.z -= 0.24;
    });

    // Wind-tunnel airflow particles rushing past the chassis
    if (streaksRef.current) {
      const pos = streaksRef.current.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i) - 0.26;
        if (x < -8) x = 8;
        pos.setX(i, x);
      }
      pos.needsUpdate = true;
    }
  });

  const wheelCoords = [
    [-1.58, -0.36, 0.96],
    [1.58, -0.36, 0.96],
    [-1.58, -0.36, -0.96],
    [1.58, -0.36, -0.96],
  ];

  return (
    <group position={[1.95, -0.25, 0]}>
      <pointLight position={[4, 4, 4]} intensity={75} color="#fb923c" />
      <pointLight position={[-4, 3, -3]} intensity={55} color="#ffffff" />
      <spotLight position={[0, 7, 2]} intensity={110} angle={0.55} penumbra={0.8} color="#fed7aa" />

      <group ref={stageRef} scale={0.96}>
        <group ref={carRef}>
          {/* Lower Sculpted Carbon Chassis */}
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[4.7, 0.52, 2.04]} />
            <meshPhysicalMaterial
              color="#11131a"
              metalness={0.85}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </mesh>

          {/* Burnt-Copper Aerodynamic Side Skirts & Front Splitter */}
          <mesh position={[0.08, -0.34, 0]}>
            <boxGeometry args={[4.88, 0.1, 2.12]} />
            <meshStandardMaterial color="#c25921" metalness={0.92} roughness={0.18} />
          </mesh>

          {/* Sloped Nose & Hood */}
          <mesh position={[-1.45, 0.12, 0]} rotation={[0, 0, 0.16]}>
            <boxGeometry args={[1.95, 0.28, 1.88]} />
            <meshPhysicalMaterial
              color="#181b24"
              metalness={0.88}
              roughness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.04}
            />
          </mesh>

          {/* Copper Hood Vent Accent */}
          <mesh position={[-1.2, 0.24, 0]} rotation={[0, 0, 0.16]}>
            <boxGeometry args={[0.72, 0.06, 0.72]} />
            <meshStandardMaterial color="#fb923c" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Tinted Glass Teardrop Canopy */}
          <mesh position={[0.15, 0.42, 0]}>
            <boxGeometry args={[2.15, 0.56, 1.56]} />
            <meshPhysicalMaterial
              color="#060911"
              metalness={0.3}
              roughness={0.04}
              clearcoat={1}
              ior={1.5}
            />
          </mesh>

          {/* Fastback Rear Deck */}
          <mesh position={[1.55, 0.22, 0]} rotation={[0, 0, -0.14]}>
            <boxGeometry args={[1.65, 0.34, 1.88]} />
            <meshPhysicalMaterial
              color="#141720"
              metalness={0.88}
              roughness={0.1}
              clearcoat={1}
            />
          </mesh>

          {/* Active Carbon Rear Aero Wing */}
          <group position={[2.22, 0.64, 0]}>
            <mesh>
              <boxGeometry args={[0.42, 0.05, 2.02]} />
              <meshStandardMaterial color="#c25921" metalness={0.9} roughness={0.18} />
            </mesh>
            {[-0.55, 0.55].map((z, idx) => (
              <mesh key={idx} position={[-0.08, -0.22, z]}>
                <boxGeometry args={[0.08, 0.42, 0.06]} />
                <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
              </mesh>
            ))}
          </group>

          {/* Glowing LED Headlight Blades */}
          {[-0.72, 0.72].map((z, idx) => (
            <mesh key={idx} position={[-2.36, 0.02, z]}>
              <boxGeometry args={[0.08, 0.08, 0.44]} />
              <meshStandardMaterial
                color="#fff7ed"
                emissive="#fb923c"
                emissiveIntensity={3.2}
              />
            </mesh>
          ))}

          {/* Full-Width Crimson Taillight Bar */}
          <mesh position={[2.36, 0.14, 0]}>
            <boxGeometry args={[0.06, 0.07, 1.84]} />
            <meshStandardMaterial
              color="#ef4444"
              emissive="#ef4444"
              emissiveIntensity={3.0}
            />
          </mesh>

          {/* 4 Multi-Spoke Wheels with Glowing Ceramic Brake Calipers */}
          {wheelCoords.map(([wx, wy, wz], idx) => (
            <group key={idx} position={[wx, wy, wz]}>
              <group ref={(el) => (wheelsRef.current[idx] = el)}>
                {/* Tire */}
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.44, 0.44, 0.34, 32]} />
                  <meshStandardMaterial color="#090a0d" roughness={0.85} metalness={0.1} />
                </mesh>
                {/* Alloy Rim */}
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.31, 0.31, 0.36, 24]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.15} />
                </mesh>
                {/* Spokes */}
                {[0, 1, 2].map((s) => (
                  <mesh key={s} rotation={[0, 0, (s * Math.PI) / 3]}>
                    <boxGeometry args={[0.56, 0.05, 0.37]} />
                    <meshStandardMaterial color="#e2e8f0" metalness={0.96} roughness={0.12} />
                  </mesh>
                ))}
              </group>
              {/* Glowing Copper-Orange Brake Caliper */}
              <mesh position={[0.14, 0.08, wz > 0 ? 0.12 : -0.12]}>
                <boxGeometry args={[0.16, 0.22, 0.08]} />
                <meshStandardMaterial color="#fb923c" emissive="#ea580c" emissiveIntensity={0.8} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Reflective Wind-Tunnel Floor Plane */}
        <mesh position={[0, -0.82, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[14, 8]} />
          <meshStandardMaterial color="#05070c" metalness={0.9} roughness={0.16} />
        </mesh>

        {/* Airflow Velocity Particles */}
        <points ref={streaksRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={streakPositions.length / 3}
              array={streakPositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#fdba74"
            size={0.06}
            transparent
            opacity={0.75}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
      </group>
    </group>
  );
}
