import React from 'react';
import { motion } from 'framer-motion';
import { ParticleField2D } from '../ParticleField2D';

/**
 * Ad 01: Smartphone Advertisement — Rotating 3D Titanium Flagship Reveal
 */
export function Ad01Smartphone({ ad, webglFailed }) {
  return (
    <div
      className="ad-scene"
      style={{
        background:
          'radial-gradient(circle at 72% 50%, #0b264d 0%, #050c1f 48%, #02040a 100%)',
      }}
    >
      {/* Perspective Cyber Horizon Floor Grid */}
      <div
        style={{
          position: 'absolute',
          left: '-20%',
          right: '-20%',
          bottom: '-180px',
          height: '580px',
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.22) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          transform: 'perspective(900px) rotateX(68deg)',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 10%, transparent 90%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 10%, transparent 90%)',
        }}
      />

      {/* Pulsing Cyan-Indigo Halo behind 3D Smartphone */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          right: '170px',
          top: '140px',
          width: '780px',
          height: '780px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(56,189,248,0.34) 0%, rgba(129,140,248,0.16) 45%, transparent 72%)',
          filter: 'blur(36px)',
        }}
      />

      {/* Rotating HUD Orbital Ring */}
      <svg
        width="820"
        height="820"
        viewBox="0 0 820 820"
        style={{
          position: 'absolute',
          right: '150px',
          top: '130px',
          opacity: 0.35,
          animation: 'rotateSlow 28s linear infinite',
        }}
      >
        <circle
          cx="410"
          cy="410"
          r="350"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.5"
          strokeDasharray="14 22"
        />
        <circle
          cx="410"
          cy="410"
          r="290"
          fill="none"
          stroke="#818cf8"
          strokeWidth="1"
          strokeDasharray="4 16"
        />
      </svg>

      <ParticleField2D color="#38bdf8" secondaryColor="#818cf8" mode="bokeh" count={40} opacity={0.55} />

      {/* Automatic 2D/CSS-3D Fallback if WebGL Context Fails */}
      {webglFailed && (
        <div
          style={{
            position: 'absolute',
            right: '360px',
            top: '200px',
            width: '320px',
            height: '660px',
            borderRadius: '44px',
            border: '6px solid #94a3b8',
            background: 'linear-gradient(155deg, #0ea5e9 0%, #1e1b4b 55%, #020617 100%)',
            boxShadow: '0 30px 90px rgba(56, 189, 248, 0.45)',
            animation: 'floatSlow 4s ease-in-out infinite',
          }}
        />
      )}
    </div>
  );
}
