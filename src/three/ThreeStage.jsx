import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

import { Smartphone3D } from './models/Smartphone3D';
import { Perfume3D } from './models/Perfume3D';
import { Jewellery3D } from './models/Jewellery3D';
import { Cosmetics3D } from './models/Cosmetics3D';
import { Watch3D } from './models/Watch3D';
import { Electronics3D } from './models/Electronics3D';
import { SportsCar3D } from './models/SportsCar3D';
import { AmbientParticles3D } from './models/AmbientParticles3D';

function SceneContent({ adId }) {
  switch (adId) {
    case 'smartphone':
      return <Smartphone3D />;
    case 'fashion':
      return <AmbientParticles3D color="#f59e0b" mode="float" count={220} />;
    case 'perfume':
      return <Perfume3D />;
    case 'food':
      return <AmbientParticles3D color="#ff6b2b" mode="embers" count={280} />;
    case 'jewellery':
      return <Jewellery3D />;
    case 'automobile':
      return <SportsCar3D />;
    case 'cosmetics':
      return <Cosmetics3D />;
    case 'watch':
      return <Watch3D />;
    case 'electronics':
      return <Electronics3D />;
    case 'realestate':
      return <AmbientParticles3D color="#f5b971" mode="float" count={180} />;
    default:
      return null;
  }
}

/**
 * Smoothly animates 3D entry/exit over the 1000ms transition window
 * inside a single persistent WebGL context (preventing GPU context leaks).
 */
function AnimatedSlot({ adId, isExiting }) {
  const groupRef = useRef();
  const progressRef = useRef(0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    progressRef.current = Math.min(1, progressRef.current + delta / 0.95);
    const t = progressRef.current;
    // Cubic ease-out
    const eased = 1 - Math.pow(1 - t, 3);

    if (isExiting) {
      const s = 1 - eased * 0.25;
      groupRef.current.scale.setScalar(s);
      groupRef.current.position.z = -eased * 4;
      groupRef.current.position.x = -eased * 1.8;
    } else {
      const s = 0.78 + eased * 0.22;
      groupRef.current.scale.setScalar(s);
      groupRef.current.position.z = (1 - eased) * 2.2;
      groupRef.current.position.x = (1 - eased) * 1.4;
    }
  });

  return (
    <group ref={groupRef}>
      <SceneContent adId={adId} />
    </group>
  );
}

/**
 * Single persistent WebGL stage overlaid transparently above backgrounds
 * and underneath foreground typography HUD.
 */
export function ThreeStage({ activeAdId, prevAdId, isTransitioning, onContextLost }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleLost = (e) => {
      e.preventDefault();
      if (onContextLost) onContextLost();
    };
    el.addEventListener('webglcontextlost', handleLost, true);
    return () => el.removeEventListener('webglcontextlost', handleLost, true);
  }, [onContextLost]);

  return (
    <div
      ref={containerRef}
      className="led-three-canvas"
      style={{
        position: 'absolute',
        inset: 0,
        width: '1920px',
        height: '1080px',
        zIndex: 25,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        dpr={[1, 1.25]}
        resize={{ scroll: false, offsetSize: true }}
        camera={{ position: [0, 0, 7.8], fov: 44, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        style={{ width: '1920px', height: '1080px', background: 'transparent' }}
      >
        <ambientLight intensity={0.42} />
        <directionalLight position={[5, 6, 6]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-6, -3, 4]} intensity={0.85} color="#bae6fd" />

        {/* Procedural Studio Reflection Environment — 100% offline, zero external HDR fetches */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={3.5}
              color="#ffffff"
              scale={[10, 4, 1]}
              position={[0, 5, -6]}
            />
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#38bdf8"
              scale={[6, 10, 1]}
              position={[-8, 0, 2]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#fbbf24"
              scale={[6, 10, 1]}
              position={[8, 1, 2]}
              rotation={[0, -Math.PI / 2, 0]}
            />
            <Lightformer
              form="ring"
              intensity={2.0}
              color="#f8fafc"
              scale={6}
              position={[0, -5, 2]}
              rotation={[Math.PI / 2, 0, 0]}
            />
          </group>
        </Environment>

        {isTransitioning && prevAdId && prevAdId !== activeAdId && (
          <AnimatedSlot key={`exit-${prevAdId}`} adId={prevAdId} isExiting />
        )}
        <AnimatedSlot key={`enter-${activeAdId}`} adId={activeAdId} isExiting={false} />
      </Canvas>
    </div>
  );
}
