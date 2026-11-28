import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ResilientHeroImage } from '../ResilientHeroImage';
import { ParticleField2D } from '../ParticleField2D';

/**
 * Ad 10: Real Estate Advertisement — Luxury Penthouse Architectural Reveal
 */
export function Ad10RealEstate({ ad }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.realestate-hero-img',
        { scale: 1.14, y: 24 },
        { scale: 1.02, y: -8, duration: 8.6, ease: 'power1.out' }
      );
      gsap.fromTo(
        '.arch-grid-line',
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 0.35, duration: 1.4, stagger: 0.12, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.arch-letterbox-top',
        { height: 180 },
        { height: 48, duration: 1.6, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.arch-letterbox-bottom',
        { height: 180 },
        { height: 48, duration: 1.6, ease: 'power3.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="ad-scene" style={{ background: '#07090e' }}>
      <ResilientHeroImage
        src={ad.imageSrc}
        alt={ad.productName}
        accentColor="#f5b971"
        secondaryColor="#60a5fa"
        className="realestate-hero-img"
      />

      {/* Twilight Architectural Scrim */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(7,9,14,0.65) 0%, rgba(9,11,16,0.12) 45%, rgba(7,9,14,0.88) 100%)',
        }}
      />

      {/* Widescreen 2.39:1 Cinema Letterbox Reveal */}
      <div
        className="arch-letterbox-top"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, background: '#040508', zIndex: 15 }}
      />
      <div
        className="arch-letterbox-bottom"
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: '#040508', zIndex: 15 }}
      />

      {/* Architectural Blueprint Horizon Lines */}
      {[220, 540, 860].map((top, idx) => (
        <div
          key={idx}
          className="arch-grid-line"
          style={{
            position: 'absolute',
            left: '80px',
            right: '80px',
            top: `${top}px`,
            height: '1px',
            background: 'linear-gradient(90deg, rgba(245,185,113,0.4), transparent 70%)',
            transformOrigin: 'left center',
            pointerEvents: 'none',
          }}
        />
      ))}

      <ParticleField2D color="#f5b971" secondaryColor="#93c5fd" mode="dust" count={32} opacity={0.48} />
    </div>
  );
}
