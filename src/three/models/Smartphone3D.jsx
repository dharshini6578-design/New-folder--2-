import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Ad 01: Premium Titanium Smartphone with animated OLED screen texture,
 * triple-periscope camera island, and orbital holographic telemetry rings.
 */
export function Smartphone3D() {
  const phoneGroup = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  // Procedural animated OLED lockscreen texture
  const { screenTexture, screenCanvas, screenCtx } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return { screenTexture: texture, screenCanvas: canvas, screenCtx: ctx };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Cinematic rotating reveal with smooth tilt
    if (phoneGroup.current) {
      phoneGroup.current.rotation.y = -0.35 + Math.sin(t * 0.72) * 0.85 + t * 0.35;
      phoneGroup.current.rotation.x = Math.sin(t * 0.5) * 0.14;
      phoneGroup.current.rotation.z = -0.08 + Math.cos(t * 0.6) * 0.05;
      phoneGroup.current.position.y = Math.sin(t * 1.4) * 0.14;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.4;
      ring1Ref.current.rotation.x = Math.PI * 0.38 + Math.sin(t * 0.5) * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.32;
      ring2Ref.current.rotation.y = t * 0.25;
    }

    // Update OLED screen animation
    if (screenCtx) {
      const w = screenCanvas.width;
      const h = screenCanvas.height;
      const grad = screenCtx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#020617');
      grad.addColorStop(0.45, '#0c2348');
      grad.addColorStop(1, '#1e1b4b');
      screenCtx.fillStyle = grad;
      screenCtx.fillRect(0, 0, w, h);

      // Animated horizon aurora wave
      for (let layer = 0; layer < 4; layer++) {
        screenCtx.beginPath();
        const baseY = h * (0.48 + layer * 0.08);
        screenCtx.moveTo(0, h);
        for (let x = 0; x <= w; x += 16) {
          const y =
            baseY +
            Math.sin(x * 0.012 + t * (1.4 + layer * 0.3) + layer) * (44 - layer * 6) +
            Math.cos(x * 0.006 - t) * 20;
          screenCtx.lineTo(x, y);
        }
        screenCtx.lineTo(w, h);
        screenCtx.closePath();
        const waveGrad = screenCtx.createLinearGradient(0, baseY - 60, 0, h);
        waveGrad.addColorStop(
          0,
          layer % 2 === 0 ? 'rgba(56, 189, 248, 0.55)' : 'rgba(129, 140, 248, 0.45)'
        );
        waveGrad.addColorStop(1, 'rgba(2, 6, 23, 0.05)');
        screenCtx.fillStyle = waveGrad;
        screenCtx.fill();
      }

      // Glowing titanium Aether emblem & telemetry
      screenCtx.save();
      screenCtx.fillStyle = 'rgba(255,255,255,0.92)';
      screenCtx.font = 'bold 54px Orbitron, sans-serif';
      screenCtx.textAlign = 'center';
      screenCtx.fillText('10:28', w / 2, 185);
      screenCtx.font = '600 18px Inter, sans-serif';
      screenCtx.fillStyle = 'rgba(125, 211, 252, 0.9)';
      screenCtx.fillText('AETHER OS  •  NEURAL CORE', w / 2, 225);

      // Subtle dynamic island pill
      screenCtx.fillStyle = '#000000';
      screenCtx.beginPath();
      screenCtx.roundRect(w / 2 - 58, 28, 116, 28, 14);
      screenCtx.fill();
      screenCtx.restore();

      screenTexture.needsUpdate = true;
    }
  });

  return (
    <group position={[2.35, 0, 0]}>
      <pointLight position={[3, 3, 4]} intensity={45} color="#38bdf8" />
      <pointLight position={[-3, -2, 3]} intensity={32} color="#818cf8" />
      <spotLight position={[0, 6, 3]} intensity={70} angle={0.45} penumbra={0.8} color="#e0f2fe" />

      <group ref={phoneGroup} scale={1.0}>
        {/* Brushed Titanium Chassis */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.12, 4.32, 0.19]} />
          <meshStandardMaterial color="#8b95a5" metalness={0.94} roughness={0.18} />
        </mesh>

        {/* Inner Obsidian Frame */}
        <mesh position={[0, 0, 0.005]}>
          <boxGeometry args={[2.04, 4.24, 0.195]} />
          <meshStandardMaterial color="#0b101b" metalness={0.6} roughness={0.25} />
        </mesh>

        {/* Front OLED Display */}
        <mesh position={[0, 0, 0.105]}>
          <planeGeometry args={[1.94, 4.12]} />
          <meshStandardMaterial
            map={screenTexture}
            emissiveMap={screenTexture}
            emissive="#ffffff"
            emissiveIntensity={0.65}
            roughness={0.08}
            metalness={0.1}
          />
        </mesh>

        {/* Rear Matte Ceramic Glass */}
        <mesh position={[0, 0, -0.104]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.98, 4.18]} />
          <meshPhysicalMaterial
            color="#151d2e"
            metalness={0.45}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        {/* Triple-Periscope Camera Island */}
        <group position={[0.48, 1.38, -0.14]}>
          <mesh>
            <boxGeometry args={[0.84, 0.94, 0.08]} />
            <meshStandardMaterial color="#1b2436" metalness={0.88} roughness={0.15} />
          </mesh>
          {[
            [-0.2, 0.24],
            [-0.2, -0.22],
            [0.2, 0.02],
          ].map(([cx, cy], idx) => (
            <group key={idx} position={[cx, cy, -0.05]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.16, 0.16, 0.07, 32]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.12} />
              </mesh>
              <mesh position={[0, 0, -0.036]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.11, 0.11, 0.02, 24]} />
                <meshPhysicalMaterial
                  color="#020617"
                  metalness={0.2}
                  roughness={0.02}
                  clearcoat={1}
                  ior={1.6}
                />
              </mesh>
              <mesh position={[0, 0, -0.048]}>
                <ringGeometry args={[0.12, 0.14, 24]} />
                <meshBasicMaterial color="#38bdf8" side={THREE.DoubleSide} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Titanium Side Buttons */}
        <mesh position={[1.08, 0.55, 0]}>
          <boxGeometry args={[0.04, 0.55, 0.07]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>

      {/* Orbital Telemetry Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI * 0.38, 0.2, 0]}>
        <torusGeometry args={[2.95, 0.014, 16, 120]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI * 0.32, -0.3, 0.2]}>
        <torusGeometry args={[3.35, 0.01, 16, 120]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}
