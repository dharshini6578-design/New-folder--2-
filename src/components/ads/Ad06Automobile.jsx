import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ResilientHeroImage } from '../ResilientHeroImage';
import { ParticleField2D } from '../ParticleField2D';

/**
 * Ad 06: Automobile Advertisement — Hypercar in Wind Tunnel with Dynamic Camera Pan & Speed Lines
 */
export function Ad06Automobile({ ad, webglFailed }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.car-hero-img',
        { scale: 1.24, x: 95, y: 12 },
        { scale: 1.04, x: -18, y: 0, duration: 9.5, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="ad-scene" style={{ background: '#040508' }}>
      {/* Wind tunnel atmosphere photo (subtle backdrop behind live 3D hypercar, or full hero on WebGL fallback) */}
      <ResilientHeroImage
        src={ad.imageSrc}
        alt={ad.productName}
        accentColor="#fb923c"
        secondaryColor="#ef4444"
        className="car-hero-img"
        style={{ opacity: webglFailed ? 1 : 0.34 }}
      />

      {/* Wind Tunnel Dark Contrast Scrim */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(96deg, rgba(4,5,8,0.96) 0%, rgba(7,9,14,0.82) 40%, rgba(7,9,14,0.28) 72%, rgba(4,5,8,0.45) 100%)',
        }}
      />

      {/* Copper Wind-Tunnel Spotlight */}
      <div
        style={{
          position: 'absolute',
          right: '140px',
          top: '140px',
          width: '860px',
          height: '620px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(251,146,60,0.22) 0%, transparent 70%)',
          filter: 'blur(42px)',
        }}
      />

      {/* Dynamic Aerodynamic Speed Streaks */}
      <ParticleField2D color="#fb923c" secondaryColor="#f8fafc" mode="streaks" count={38} opacity={0.62} />
    </div>
  );
}
