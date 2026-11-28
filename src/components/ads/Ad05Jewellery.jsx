import React from 'react';
import { motion } from 'framer-motion';
import { ParticleField2D } from '../ParticleField2D';

/**
 * Ad 05: Jewellery Advertisement — Gold & Diamond Suite with Prismatic Light Flares
 */
export function Ad05Jewellery({ ad, webglFailed }) {
  return (
    <div
      className="ad-scene"
      style={{
        background:
          'radial-gradient(circle at 28% 48%, #1d1a26 0%, #0a0b12 50%, #030407 100%)',
      }}
    >
      {/* Prismatic Anamorphic Lens Flare Cross on Left Showcase */}
      <motion.div
        animate={{ opacity: [0.35, 0.75, 0.35], scaleX: [0.9, 1.15, 0.9] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          left: '120px',
          top: '390px',
          width: '860px',
          height: '4px',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)',
          filter: 'blur(2px)',
        }}
      />

      {/* Champagne Gold Aura */}
      <div
        style={{
          position: 'absolute',
          left: '210px',
          top: '190px',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(226,185,111,0.28) 0%, rgba(248,250,252,0.08) 45%, transparent 70%)',
          filter: 'blur(38px)',
        }}
      />

      {/* Rotating Facet Geometry Graphics */}
      <svg
        width="760"
        height="760"
        viewBox="0 0 760 760"
        style={{
          position: 'absolute',
          left: '175px',
          top: '160px',
          opacity: 0.24,
          animation: 'rotateReverse 42s linear infinite',
        }}
      >
        <polygon
          points="380,40 674,210 674,550 380,720 86,550 86,210"
          fill="none"
          stroke="#e2b96f"
          strokeWidth="1.5"
        />
        <polygon
          points="380,110 614,245 614,515 380,650 146,515 146,245"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1"
          strokeDasharray="6 12"
        />
      </svg>

      <ParticleField2D color="#ffffff" secondaryColor="#e2b96f" mode="sparkle" count={48} opacity={0.85} />

      {webglFailed && (
        <div
          style={{
            position: 'absolute',
            right: '360px',
            top: '290px',
            width: '340px',
            height: '340px',
            borderRadius: '50%',
            border: '24px solid #e2b96f',
            boxShadow: '0 0 80px rgba(226,185,111,0.5), inset 0 0 40px rgba(255,255,255,0.4)',
            animation: 'floatSlow 4s ease-in-out infinite',
          }}
        />
      )}
    </div>
  );
}
