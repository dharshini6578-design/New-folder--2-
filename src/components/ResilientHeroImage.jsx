import React, { useState } from 'react';

/**
 * Displays high-resolution studio hero imagery with automatic fallback
 * so an empty image placeholder is never shown even if an asset fails.
 */
export function ResilientHeroImage({
  src,
  alt,
  accentColor = '#f59e0b',
  secondaryColor = '#e11d48',
  style = {},
  className = '',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={className}
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 72% 48%, ${accentColor}44 0%, ${secondaryColor}22 42%, #05070d 78%)`,
          ...style,
        }}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      decoding="async"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center center',
        ...style,
      }}
    />
  );
}
