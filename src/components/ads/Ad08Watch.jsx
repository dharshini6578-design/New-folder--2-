import React from 'react';
import { motion } from 'framer-motion';
import { ParticleField2D } from '../ParticleField2D';

/**
 * Ad 08: Watch Advertisement — Rotating 3D Swiss Tourbillon & Horological Blueprint Graphics
 */
export function Ad08Watch({ ad, webglFailed }) {
  return (
    <div
      className="ad-scene"
      style={{
        background:
          'radial-gradient(circle at 70% 50%, #0d2329 0%, #050c10 52%, #020406 100%)',
      }}
    >
      {/* Swiss Horological Blueprint Calibre Rings */}
      <svg
        width="880"
        height="880"
        viewBox="0 0 880 880"
        style={{
          position: 'absolute',
          right: '130px',
          top: '100px',
          opacity: 0.28,
          animation: 'rotateSlow 45s linear infinite',
        }}
      >
        <circle cx="440" cy="440" r="390" fill="none" stroke="#2dd4bf" strokeWidth="1" strokeDasharray="3 12" />
        <circle cx="440" cy="440" r="330" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="30 16" />
        {Array.from({ length: 60 }, (_, i) => {
          const angle = (i * 6 * Math.PI) / 180;
          const r1 = i % 5 === 0 ? 355 : 370;
          const r2 = 382;
          return (
            <line
              key={i}
              x1={440 + Math.cos(angle) * r1}
              y1={440 + Math.sin(angle) * r1}
              x2={440 + Math.cos(angle) * r2}
              y2={440 + Math.sin(angle) * r2}
              stroke={i % 5 === 0 ? '#2dd4bf' : '#94a3b8'}
              strokeWidth={i % 5 === 0 ? '2.5' : '1'}
            />
          );
        })}
      </svg>

      {/* Subtle Precision Spotlight */}
      <motion.div
        animate={{ opacity: [0.38, 0.65, 0.38] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          right: '220px',
          top: '170px',
          width: '720px',
          height: '720px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(45,212,191,0.24) 0%, rgba(203,213,225,0.08) 48%, transparent 72%)',
          filter: 'blur(38px)',
        }}
      />

      <ParticleField2D color="#2dd4bf" secondaryColor="#e2e8f0" mode="dust" count={36} opacity={0.5} />

      {webglFailed && (
        <div
          style={{
            position: 'absolute',
            right: '330px',
            top: '270px',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            border: '18px solid #cbd5e1',
            background: 'radial-gradient(circle, #0f172a 0%, #020617 80%)',
            boxShadow: '0 0 80px rgba(45,212,191,0.35)',
            animation: 'floatSlow 4s ease-in-out infinite',
          }}
        />
      )}
    </div>
  );
}
