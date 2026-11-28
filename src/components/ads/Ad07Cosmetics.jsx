import React from 'react';
import { motion } from 'framer-motion';
import { ParticleField2D } from '../ParticleField2D';

/**
 * Ad 07: Cosmetics Advertisement — Botanical Serum & Zero-Gravity Pearls with Iridescent Silk Waves
 */
export function Ad07Cosmetics({ ad, webglFailed }) {
  return (
    <div
      className="ad-scene"
      style={{
        background:
          'radial-gradient(circle at 28% 48%, #36132f 0%, #170816 52%, #070308 100%)',
      }}
    >
      {/* Flowing Iridescent Silk Ribbon Waves */}
      <motion.svg
        viewBox="0 0 1920 1080"
        animate={{ y: [0, -24, 0], scaleY: [1, 1.06, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', inset: 0, width: '1920px', height: '1080px', opacity: 0.42 }}
      >
        <defs>
          <linearGradient id="silkGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f472b6" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#fbcfe8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path
          d="M -100 840 Q 480 480 1020 720 T 2040 420"
          fill="none"
          stroke="url(#silkGrad1)"
          strokeWidth="120"
        />
      </motion.svg>

      {/* Soft Rose-Quartz Halo Behind Left 3D Serum */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          left: '170px',
          top: '170px',
          width: '740px',
          height: '740px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(244,114,182,0.34) 0%, rgba(251,207,232,0.14) 48%, transparent 72%)',
          filter: 'blur(42px)',
        }}
      />

      <ParticleField2D color="#fbcfe8" secondaryColor="#f472b6" mode="bokeh" count={52} opacity={0.68} />

      {webglFailed && (
        <div
          style={{
            position: 'absolute',
            right: '370px',
            top: '250px',
            width: '250px',
            height: '460px',
            borderRadius: '120px 120px 36px 36px',
            background: 'linear-gradient(170deg, #fbcfe8 0%, #f472b6 55%, #9d174d 100%)',
            boxShadow: '0 24px 90px rgba(244,114,182,0.45)',
            animation: 'floatSlow 4.2s ease-in-out infinite',
          }}
        />
      )}
    </div>
  );
}
