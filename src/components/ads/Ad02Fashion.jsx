import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ResilientHeroImage } from '../ResilientHeroImage';
import { ParticleField2D } from '../ParticleField2D';

/**
 * Ad 02: Fashion Advertisement — Editorial Runway Transitions & Multi-Plane Slices
 */
export function Ad02Fashion({ ad }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.fashion-hero-img',
        { scale: 1.16, x: 45 },
        { scale: 1.03, x: 0, duration: 8.5, ease: 'power1.out' }
      );
      gsap.fromTo(
        '.fashion-curtain',
        { scaleY: 1 },
        { scaleY: 0, duration: 1.1, stagger: 0.08, ease: 'power4.inOut', transformOrigin: 'top center' }
      );
      gsap.fromTo(
        '.fashion-frame-accent',
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 1.4, delay: 0.35, ease: 'power3.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="ad-scene" style={{ background: '#0e0407' }}>
      {/* Studio Editorial Hero Photography with Slow Cinematic Pan-Zoom */}
      <ResilientHeroImage
        src={ad.imageSrc}
        alt={ad.productName}
        accentColor="#f59e0b"
        secondaryColor="#e11d48"
        className="fashion-hero-img"
      />

      {/* Dramatic Left-Side Editorial Vignette for Crisp Typography Contrast */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(95deg, rgba(10,3,6,0.95) 0%, rgba(16,5,9,0.82) 38%, rgba(16,5,9,0.18) 70%, rgba(10,3,6,0.45) 100%)',
        }}
      />

      {/* Warm Golden Runway Spotlight Cone */}
      <div
        style={{
          position: 'absolute',
          right: '240px',
          top: '-140px',
          width: '680px',
          height: '1320px',
          background:
            'radial-gradient(ellipse at center, rgba(245,158,11,0.22) 0%, rgba(225,29,72,0.08) 45%, transparent 72%)',
          transform: 'rotate(-14deg)',
          pointerEvents: 'none',
        }}
      />

      {/* Architectural Editorial Frame Overlay */}
      <div
        className="fashion-frame-accent"
        style={{
          position: 'absolute',
          inset: '42px',
          border: '1px solid rgba(245, 158, 11, 0.28)',
          pointerEvents: 'none',
        }}
      />

      {/* Multi-Plane Runway Shutter Reveal Curtains */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', pointerEvents: 'none', zIndex: 18 }}>
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="fashion-curtain"
            style={{
              flex: 1,
              background: idx % 2 === 0 ? '#140509' : '#090204',
            }}
          />
        ))}
      </div>

      <ParticleField2D color="#f59e0b" secondaryColor="#fda4af" mode="bokeh" count={36} opacity={0.55} />
    </div>
  );
}
