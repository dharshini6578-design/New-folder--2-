import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ResilientHeroImage } from '../ResilientHeroImage';
import { ParticleField2D } from '../ParticleField2D';

/**
 * Ad 04: Food Advertisement — Gourmet Burger, Pizza & Sparkling Beverage with Appetizing Motion
 */
export function Ad04Food({ ad }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.food-hero-img',
        { scale: 1.18, rotation: -1.2 },
        { scale: 1.04, rotation: 0, duration: 8.2, ease: 'power2.out' }
      );
      gsap.fromTo(
        '.food-burst-ring',
        { scale: 0.4, opacity: 0.9 },
        { scale: 1.5, opacity: 0, duration: 1.6, stagger: 0.3, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="ad-scene" style={{ background: '#120602' }}>
      <ResilientHeroImage
        src={ad.imageSrc}
        alt={ad.productName}
        accentColor="#ff6b2b"
        secondaryColor="#facc15"
        className="food-hero-img"
      />

      {/* Rich Dark-Left Contrast Scrim */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(92deg, rgba(15,5,2,0.96) 0%, rgba(20,7,2,0.84) 36%, rgba(20,7,2,0.16) 66%, rgba(12,4,1,0.4) 100%)',
        }}
      />

      {/* Warm Sizzle Glow Under Culinary Trio */}
      <motion.div
        animate={{ opacity: [0.45, 0.78, 0.45], scale: [1, 1.06, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          right: '140px',
          bottom: '-140px',
          width: '920px',
          height: '460px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,43,0.45) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Dynamic Heat-Wave Kinetic Rings */}
      {[0, 1].map((idx) => (
        <div
          key={idx}
          className="food-burst-ring"
          style={{
            position: 'absolute',
            right: '260px',
            top: '220px',
            width: '620px',
            height: '620px',
            borderRadius: '50%',
            border: '2px solid rgba(250, 204, 21, 0.35)',
            pointerEvents: 'none',
          }}
        />
      ))}

      <ParticleField2D color="#ff6b2b" secondaryColor="#facc15" mode="embers" count={65} opacity={0.85} />
    </div>
  );
}
