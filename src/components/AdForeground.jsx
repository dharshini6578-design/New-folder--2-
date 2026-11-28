import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { AdTypography } from './AdTypography';

/**
 * Distinct, non-repetitive layout compositions for each of the 10 advertisements.
 * Zero shared single template: layouts vary across left-tech, runway masthead,
 * symmetrical perfume theatre, diagonal culinary poster, right-aligned gallery/beauty,
 * cockpit telemetry, horology split, cyber command, and panoramic letterbox.
 */
export function AdForeground({ ad }) {
  const hudRef = useRef(null);

  useEffect(() => {
    if (!hudRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.fg-anim', {
        y: 36,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: 'power3.out',
      });
    }, hudRef);
    return () => ctx.revert();
  }, [ad.id]);

  // 1. Symmetrical Perfume Theatre (Ad 03): Bottle centered, left title + right fragrance notes
  if (ad.layoutMode === 'symmetrical-perfume') {
    return (
      <div ref={hudRef} style={{ position: 'absolute', inset: 0, width: '1920px', height: '1080px', pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: '96px',
            top: '130px',
            width: '560px',
          }}
        >
          <div
            className="fg-anim font-montserrat"
            style={{ fontSize: '14px', letterSpacing: '0.35em', color: ad.palette.accent, marginBottom: '18px' }}
          >
            {ad.brand} • {ad.badge}
          </div>
          <div
            className="fg-anim font-montserrat"
            style={{ fontSize: '20px', letterSpacing: '0.24em', color: 'rgba(255,255,255,0.75)', marginBottom: '16px' }}
          >
            {ad.productName}
          </div>
          <h1
            className="fg-anim font-cormorant"
            style={{ fontSize: '104px', lineHeight: 0.94, fontWeight: 700, color: '#ffffff', marginBottom: '26px' }}
          >
            ESSENCE OF{' '}
            <span style={{ color: ad.palette.accent, fontStyle: 'italic' }}>MIDNIGHT</span>
          </h1>
          <p className="fg-anim" style={{ fontSize: '24px', lineHeight: 1.48, color: 'rgba(254,243,199,0.86)' }}>
            {ad.tagline}
          </p>
        </div>

        {/* Right-Side Vertical Olfactory Pyramid Notes */}
        <div
          style={{
            position: 'absolute',
            right: '96px',
            top: '260px',
            width: '400px',
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
            textAlign: 'right',
          }}
        >
          {[
            { tier: 'TOP NOTE', note: 'KASHMIRI SAFFRON' },
            { tier: 'HEART NOTE', note: 'SMOKED BLACK OUD' },
            { tier: 'BASE NOTE', note: 'GILDED AMBERGRIS' },
          ].map((item, i) => (
            <div
              key={i}
              className="fg-anim"
              style={{
                padding: '18px 24px',
                borderRight: `3px solid ${ad.palette.accent}`,
                background: 'linear-gradient(270deg, rgba(251,191,36,0.12), transparent)',
              }}
            >
              <div className="font-montserrat" style={{ fontSize: '12px', letterSpacing: '0.28em', color: ad.palette.accent }}>
                {item.tier}
              </div>
              <div className="font-cormorant" style={{ fontSize: '30px', fontWeight: 600, color: '#ffffff' }}>
                {item.note}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom-Centered CTA */}
        <div
          className="fg-anim"
          style={{
            position: 'absolute',
            left: '96px',
            bottom: '84px',
          }}
        >
          <div
            className="cta-shimmer-btn font-montserrat"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '16px',
              padding: '20px 38px',
              borderRadius: '2px',
              background: `linear-gradient(115deg, ${ad.palette.accent}, ${ad.palette.secondary})`,
              color: '#090603',
              fontSize: '17px',
              fontWeight: 800,
              letterSpacing: '0.2em',
            }}
          >
            <span>{ad.cta}</span>
            <span>→</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. Right-Aligned Gallery & Beauty Layouts (Ad 05 Jewellery & Ad 07 Cosmetics)
  if (ad.layoutMode === 'right-gallery' || ad.layoutMode === 'right-beauty') {
    return (
      <div style={{ position: 'absolute', inset: 0, width: '1920px', height: '1080px', pointerEvents: 'none' }}>
        <AdTypography
          ad={ad}
          align="right"
          styleVariant={ad.styleVariant}
          headlineFont={ad.headlineFont}
          specPills={ad.specPills}
        />
      </div>
    );
  }

  // 3. Diagonal High-Energy Culinary Poster (Ad 04 Food)
  if (ad.layoutMode === 'diagonal-culinary') {
    return (
      <div ref={hudRef} style={{ position: 'absolute', inset: 0, width: '1920px', height: '1080px', pointerEvents: 'none' }}>
        {/* Angled Promotional Flame Ribbon */}
        <div
          className="fg-anim font-bebas"
          style={{
            position: 'absolute',
            top: '96px',
            left: '104px',
            padding: '10px 30px',
            background: '#facc15',
            color: '#140702',
            fontSize: '28px',
            letterSpacing: '0.12em',
            transform: 'rotate(-3deg)',
            boxShadow: '0 12px 35px rgba(250, 204, 21, 0.45)',
          }}
        >
          LIMITED CHEF COMBO • SERVED SIZZLING HOT
        </div>

        <AdTypography
          ad={ad}
          styleVariant="culinary"
          headlineFont="font-bebas"
          specPills={ad.specPills}
        />
      </div>
    );
  }

  // 4. Panoramic Widescreen Architectural Reveal (Ad 10 Real Estate)
  if (ad.layoutMode === 'architectural-panoramic') {
    return (
      <div ref={hudRef} style={{ position: 'absolute', inset: 0, width: '1920px', height: '1080px', pointerEvents: 'none' }}>
        {/* Top-Left Minimalist Developer Masthead */}
        <div
          className="fg-anim"
          style={{
            position: 'absolute',
            top: '78px',
            left: '100px',
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
          }}
        >
          <div style={{ width: '48px', height: '2px', background: ad.palette.accent }} />
          <span className="font-montserrat" style={{ fontSize: '15px', letterSpacing: '0.32em', color: ad.palette.accent }}>
            {ad.brand} • {ad.badge}
          </span>
        </div>

        {/* Bottom Panoramic Architectural Bar leaving center skyline/pool clear */}
        <div
          style={{
            position: 'absolute',
            left: '100px',
            right: '100px',
            bottom: '74px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '48px',
            padding: '34px 44px',
            background: 'linear-gradient(90deg, rgba(7,9,14,0.88) 0%, rgba(9,11,16,0.72) 100%)',
            borderLeft: `4px solid ${ad.palette.accent}`,
            borderTop: '1px solid rgba(255,255,255,0.12)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <div style={{ maxWidth: '940px' }}>
            <div
              className="fg-anim font-montserrat"
              style={{ fontSize: '16px', letterSpacing: '0.26em', color: 'rgba(255,255,255,0.72)', marginBottom: '10px' }}
            >
              {ad.productName}
            </div>
            <h1
              className="fg-anim font-cormorant"
              style={{ fontSize: '76px', lineHeight: 0.98, fontWeight: 700, color: '#ffffff', marginBottom: '14px' }}
            >
              {ad.headline}
            </h1>
            <p className="fg-anim" style={{ fontSize: '22px', color: 'rgba(226,232,240,0.88)' }}>
              {ad.tagline}
            </p>
          </div>

          <div className="fg-anim" style={{ textAlign: 'right', flexShrink: 0 }}>
            <div className="font-cormorant" style={{ fontSize: '30px', fontWeight: 600, color: ad.palette.accent, marginBottom: '18px' }}>
              {ad.archKeyplate?.title}
            </div>
            <div
              className="cta-shimmer-btn font-montserrat"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '14px',
                padding: '18px 34px',
                borderRadius: '3px',
                background: `linear-gradient(115deg, ${ad.palette.accent}, #fde68a)`,
                color: '#07090e',
                fontSize: '16px',
                fontWeight: 800,
                letterSpacing: '0.18em',
              }}
            >
              <span>{ad.cta}</span>
              <span>→</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5. Fashion Runway Masthead + Default Distinct Variants (Ad 01, 02, 06, 08, 09)
  return (
    <div style={{ position: 'absolute', inset: 0, width: '1920px', height: '1080px', pointerEvents: 'none' }}>
      {/* Editorial Runway Vertical Spine for Fashion */}
      {ad.layoutMode === 'editorial-runway' && (
        <div
          className="font-playfair"
          style={{
            position: 'absolute',
            left: '34px',
            top: '50%',
            transform: 'translateY(-50%) rotate(-90deg)',
            fontSize: '15px',
            letterSpacing: '0.45em',
            color: 'rgba(245, 158, 11, 0.55)',
            whiteSpace: 'nowrap',
          }}
        >
          AUTUMN / WINTER HAUTE COUTURE • MILAN — PARIS
        </div>
      )}

      <AdTypography
        ad={ad}
        styleVariant={ad.styleVariant}
        headlineFont={ad.headlineFont}
        specPills={ad.specPills}
      />

      {/* Automobile 3D Wind-Tunnel Telemetry HUD */}
      {ad.hudStats && (
        <div
          style={{
            position: 'absolute',
            right: '90px',
            bottom: '64px',
            display: 'flex',
            gap: '34px',
            padding: '18px 30px',
            borderRadius: '14px',
            background: 'rgba(6, 8, 14, 0.72)',
            border: '1px solid rgba(251, 146, 60, 0.36)',
            backdropFilter: 'blur(14px)',
          }}
        >
          {ad.hudStats.map((item, idx) => (
            <div key={idx} style={{ minWidth: '148px' }}>
              <div
                className="font-orbitron"
                style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#fb923c', marginBottom: '6px' }}
              >
                {item.label}
              </div>
              <div className="font-orbitron" style={{ fontSize: '28px', fontWeight: 800, color: '#ffffff' }}>
                {item.value}
              </div>
              <div
                style={{
                  height: '3px',
                  marginTop: '8px',
                  background: 'linear-gradient(90deg, #fb923c, #ef4444)',
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
