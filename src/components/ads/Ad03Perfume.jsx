import React from 'react';
import { motion } from 'framer-motion';
import { ParticleField2D } from '../ParticleField2D';

/**
 * Ad 03: Perfume Advertisement — Crystal Flacon with Glowing Particles & Chiaroscuro Lighting
 */
export function Ad03Perfume({ ad, webglFailed }) {
  return (
    <div
      className="ad-scene"
      style={{
        background:
          'radial-gradient(circle at 70% 52%, #2c1a05 0%, #110a03 48%, #040302 100%)',
      }}
    >
      {/* Chiaroscuro Volumetric Light Shafts Centered Around Flacon */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.18, 0.44, 0.18], rotate: [-14 + i * 10, -10 + i * 10, -14 + i * 10] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: `${640 + i * 170}px`,
            top: '-220px',
            width: '220px',
            height: '1480px',
            background:
              'linear-gradient(180deg, rgba(251,191,36,0.34) 0%, rgba(217,119,6,0.08) 65%, transparent 100%)',
            filter: 'blur(32px)',
            transformOrigin: 'top center',
          }}
        />
      ))}

      {/* Golden Mist Aura Centered */}
      <motion.div
        animate={{ scale: [0.95, 1.08, 0.95] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          left: '610px',
          top: '180px',
          width: '720px',
          height: '720px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(251,191,36,0.3) 0%, rgba(217,119,6,0.12) 48%, transparent 72%)',
          filter: 'blur(42px)',
        }}
      />

      <ParticleField2D color="#fbbf24" secondaryColor="#fde68a" mode="embers" count={52} opacity={0.7} />

      {webglFailed && (
        <div
          style={{
            position: 'absolute',
            right: '370px',
            top: '260px',
            width: '310px',
            height: '420px',
            borderRadius: '18px',
            border: '2px solid rgba(251,191,36,0.65)',
            background: 'linear-gradient(160deg, rgba(251,191,36,0.45), rgba(120,53,15,0.85))',
            boxShadow: '0 24px 100px rgba(251,191,36,0.4)',
            animation: 'floatSlow 4.5s ease-in-out infinite',
          }}
        />
      )}
    </div>
  );
}
