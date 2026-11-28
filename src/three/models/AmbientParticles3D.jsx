import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Subtle 3D volumetric particle field for studio-photography ads
 * (Fashion, Food, Automobile, Real Estate) to add genuine parallax & depth.
 */
export function AmbientParticles3D({ color = '#f59e0b', mode = 'float', count = 260 }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    const pos = pointsRef.current.geometry.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);

      if (mode === 'embers') {
        y += 0.018;
        x += Math.sin(t * 1.5 + i) * 0.004;
        if (y > 4) y = -4;
      } else if (mode === 'velocity') {
        x -= 0.14;
        if (x < -7) x = 7;
      } else {
        y += Math.sin(t * 0.8 + i) * 0.003;
      }

      pos.setXY(i, x, y);
    }
    pos.needsUpdate = true;
    pointsRef.current.rotation.y = Math.sin(t * 0.15) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={mode === 'velocity' ? 0.05 : 0.07}
        transparent
        opacity={0.72}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
