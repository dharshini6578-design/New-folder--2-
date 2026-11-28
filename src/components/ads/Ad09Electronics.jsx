import React from 'react';
import { motion } from 'framer-motion';
import { ParticleField2D } from '../ParticleField2D';

/**
 * Ad 09: Electronics Advertisement — 8K OLED TV, ANC Headphones & Smart Hub with Audio Equalizer Waves
 */
export function Ad09Electronics({ ad, webglFailed }) {
  return (
    <div
      className="ad-scene"
      style={{
        background:
          'radial-gradient(circle at 70% 48%, #1d103b 0%, #080a20 50%, #03040b 100%)',
      }}
    >
      {/* Vertical Holographic Audio Equalizer Bars */}
      <div
        style={{
          position: 'absolute',
          right: '110px',
          bottom: '72px',
          display: 'flex',
          alignItems: 'flex-end',
          gap: '10px',
          height: '130px',
          opacity: 0.45,
        }}
      >
        {Array.from({ length: 28 }, (_, i) => (
          <div
            key={i}
            style={{
              width: '10px',
              height: `${35 + ((i * 29) % 90)}px`,
              borderRadius: '999px',
              background: i % 2 === 0 ? '#22d3ee' : '#a855f7',
              transformOrigin: 'bottom center',
              animation: `equalizerPulse ${0.8 + (i % 5) * 0.22}s ease-in-out infinite`,
              animationDelay: `${i * 0.06}s`,
            }}
          />
        ))}
      </div>

      {/* Neon Cyan-Purple Holographic Glow */}
      <motion.div
        animate={{ scale: [0.96, 1.08, 0.96], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          right: '140px',
          top: '130px',
          width: '860px',
          height: '780px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(168,85,247,0.3) 0%, rgba(34,211,238,0.18) 45%, transparent 72%)',
          filter: 'blur(44px)',
        }}
      />

      <ParticleField2D color="#22d3ee" secondaryColor="#a855f7" mode="bokeh" count={44} opacity={0.62} />

      {webglFailed && (
        <div
          style={{
            position: 'absolute',
            right: '190px',
            top: '270px',
            width: '660px',
            height: '380px',
            borderRadius: '18px',
            border: '4px solid #334155',
            background: 'linear-gradient(135deg, #22d3ee 0%, #6366f1 50%, #a855f7 100%)',
            boxShadow: '0 24px 90px rgba(34,211,238,0.35)',
            animation: 'floatSlow 4.5s ease-in-out infinite',
          }}
        />
      )}
    </div>
  );
}
