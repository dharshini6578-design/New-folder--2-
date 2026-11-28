import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Ad 09: Electronics Ecosystem Trio —
 * 8K MicroLED Display + Spatial ANC Headphones + Glowing Acoustic Smart Hub
 */
export function Electronics3D() {
  const clusterRef = useRef();
  const headphonesRef = useRef();
  const hubRingRef = useRef();

  const { tvTexture, tvCanvas, tvCtx } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 288;
    const ctx = canvas.getContext('2d');
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return { tvTexture: texture, tvCanvas: canvas, tvCtx: ctx };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (clusterRef.current) {
      clusterRef.current.rotation.y = Math.sin(t * 0.45) * 0.28;
      clusterRef.current.position.y = Math.sin(t * 1.0) * 0.1;
    }
    if (headphonesRef.current) {
      headphonesRef.current.rotation.y = t * 0.6;
      headphonesRef.current.position.y = -0.35 + Math.sin(t * 1.5 + 1) * 0.16;
    }
    if (hubRingRef.current) {
      hubRingRef.current.scale.setScalar(1 + Math.sin(t * 3.5) * 0.08);
    }

    // Live 8K display shader texture
    if (tvCtx) {
      const w = tvCanvas.width;
      const h = tvCanvas.height;
      const bg = tvCtx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#04081d');
      bg.addColorStop(0.5, '#1e1044');
      bg.addColorStop(1, '#05263d');
      tvCtx.fillStyle = bg;
      tvCtx.fillRect(0, 0, w, h);

      for (let i = 0; i < 3; i++) {
        tvCtx.beginPath();
        for (let x = 0; x <= w; x += 12) {
          const y =
            h * 0.52 +
            Math.sin(x * 0.02 + t * (2 + i * 0.5) + i * 1.5) * (42 - i * 8);
          if (x === 0) tvCtx.moveTo(x, y);
          else tvCtx.lineTo(x, y);
        }
        tvCtx.strokeStyle = i === 0 ? '#22d3ee' : i === 1 ? '#a855f7' : '#f472b6';
        tvCtx.lineWidth = 4;
        tvCtx.stroke();
      }

      tvTexture.needsUpdate = true;
    }
  });

  return (
    <group position={[1.85, -0.22, 0]} scale={0.92}>
      <pointLight position={[2, 3, 4]} intensity={52} color="#22d3ee" />
      <pointLight position={[-3, -1, 3]} intensity={44} color="#a855f7" />

      <group ref={clusterRef}>
        {/* Ultra-Slim 8K OLED Cinema TV */}
        <group position={[0.15, 0.45, -0.45]} rotation={[0.04, -0.18, 0]}>
          <mesh>
            <boxGeometry args={[4.1, 2.32, 0.08]} />
            <meshStandardMaterial color="#1e293b" metalness={0.92} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[3.96, 2.18]} />
            <meshStandardMaterial
              map={tvTexture}
              emissiveMap={tvTexture}
              emissive="#ffffff"
              emissiveIntensity={0.85}
              roughness={0.06}
            />
          </mesh>
          {/* Floating Minimalist Stand */}
          <mesh position={[0, -1.32, -0.08]}>
            <boxGeometry args={[1.35, 0.07, 0.55]} />
            <meshStandardMaterial color="#64748b" metalness={0.94} roughness={0.15} />
          </mesh>
        </group>

        {/* Spatial ANC Over-Ear Headphones */}
        <group ref={headphonesRef} position={[-1.45, -0.35, 1.05]} scale={0.92}>
          {/* Headband Arc */}
          <mesh>
            <torusGeometry args={[0.72, 0.075, 16, 48, Math.PI]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.94} roughness={0.16} />
          </mesh>
          {/* Left & Right Earcups */}
          {[-0.72, 0.72].map((x, idx) => (
            <group key={idx} position={[x, -0.18, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.34, 0.34, 0.22, 32]} />
                <meshStandardMaterial color="#1e1b4b" metalness={0.75} roughness={0.22} />
              </mesh>
              <mesh position={[idx === 0 ? -0.12 : 0.12, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.26, 0.025, 12, 32]} />
                <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Smart Acoustic AI Hub */}
        <group position={[1.55, -0.95, 0.95]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.46, 0.88, 36]} />
            <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh ref={hubRingRef} position={[0, 0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.36, 0.03, 16, 48]} />
            <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.6} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
