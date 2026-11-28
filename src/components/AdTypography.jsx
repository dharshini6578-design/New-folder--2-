import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * GSAP-choreographed commercial billboard typography overlay.
 * Supports distinct kinetic entrances, font pairings, and badge aesthetics per ad.
 */
export function AdTypography({
  ad,
  styleVariant = 'kinetic', // 'kinetic' | 'editorial' | 'luxury' | 'culinary' | 'haute' | 'telemetry' | 'silk' | 'swiss' | 'cyber' | 'architectural'
  headlineFont = 'font-syne',
  accentColor,
  secondaryColor,
  specPills = [],
  align = 'left',
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      if (styleVariant === 'culinary') {
        tl.from('.ad-badge', { scale: 0.4, opacity: 0, duration: 0.45, ease: 'back.out(2)' })
          .from('.ad-product-name', { x: -80, opacity: 0, duration: 0.55 }, '-=0.2')
          .from(
            '.ad-headline-line',
            { y: 90, skewY: 6, opacity: 0, stagger: 0.1, duration: 0.65, ease: 'back.out(1.4)' },
            '-=0.3'
          )
          .from('.ad-tagline', { y: 30, opacity: 0, duration: 0.55 }, '-=0.3')
          .from('.ad-spec-pill', { scale: 0.7, opacity: 0, stagger: 0.08, duration: 0.4 }, '-=0.35')
          .from('.ad-cta-wrap', { y: 35, opacity: 0, scale: 0.9, duration: 0.5 }, '-=0.25');
      } else if (styleVariant === 'editorial' || styleVariant === 'haute' || styleVariant === 'luxury') {
        tl.from('.ad-badge', { letterSpacing: '0.6em', opacity: 0, duration: 0.8 })
          .from('.ad-product-name', { y: 24, opacity: 0, duration: 0.7 }, '-=0.45')
          .from(
            '.ad-headline-line',
            { y: 70, opacity: 0, stagger: 0.14, duration: 0.9, ease: 'power3.out' },
            '-=0.45'
          )
          .from('.ad-divider-line', { scaleX: 0, transformOrigin: align === 'right' ? 'right center' : 'left center', duration: 0.7 }, '-=0.5')
          .from('.ad-tagline', { y: 24, opacity: 0, duration: 0.75 }, '-=0.45')
          .from('.ad-spec-pill', { y: 16, opacity: 0, stagger: 0.08, duration: 0.5 }, '-=0.4')
          .from('.ad-cta-wrap', { y: 22, opacity: 0, duration: 0.65 }, '-=0.3');
      } else if (styleVariant === 'telemetry' || styleVariant === 'cyber') {
        tl.from('.ad-badge', { x: -40, opacity: 0, duration: 0.45 })
          .from('.ad-product-name', { x: -60, opacity: 0, duration: 0.5 }, '-=0.25')
          .from(
            '.ad-headline-line',
            { x: -110, opacity: 0, stagger: 0.09, duration: 0.65, ease: 'expo.out' },
            '-=0.3'
          )
          .from('.ad-tagline', { opacity: 0, x: -30, duration: 0.55 }, '-=0.35')
          .from('.ad-spec-pill', { x: -24, opacity: 0, stagger: 0.07, duration: 0.4 }, '-=0.35')
          .from('.ad-cta-wrap', { scaleX: 0.75, opacity: 0, transformOrigin: 'left center', duration: 0.5 }, '-=0.25');
      } else {
        tl.from('.ad-badge', { y: -20, opacity: 0, duration: 0.55 })
          .from('.ad-product-name', { y: 28, opacity: 0, duration: 0.6 }, '-=0.3')
          .from('.ad-headline-line', { y: 65, opacity: 0, stagger: 0.11, duration: 0.75 }, '-=0.35')
          .from('.ad-tagline', { y: 24, opacity: 0, duration: 0.6 }, '-=0.4')
          .from('.ad-spec-pill', { y: 18, opacity: 0, stagger: 0.08, duration: 0.45 }, '-=0.35')
          .from('.ad-cta-wrap', { y: 24, opacity: 0, duration: 0.55 }, '-=0.25');
      }
    }, containerRef);

    return () => ctx.revert();
  }, [ad.id, styleVariant]);

  const accent = accentColor || ad.palette.accent;
  const secondary = secondaryColor || ad.palette.secondary;
  const words = ad.headline.split(' ');
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(' ');
  const line2 = words.slice(mid).join(' ');

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: align === 'left' ? '108px' : 'auto',
        right: align === 'right' ? '108px' : 'auto',
        width: '860px',
        zIndex: 45,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: align === 'right' ? 'flex-end' : 'flex-start',
        textAlign: align === 'right' ? 'right' : 'left',
        pointerEvents: 'none',
      }}
    >
      {/* Category & Brand Badge */}
      <div
        className="ad-badge"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px',
          padding: '10px 22px',
          borderRadius: styleVariant === 'editorial' || styleVariant === 'luxury' ? '2px' : '999px',
          background: 'rgba(255, 255, 255, 0.06)',
          border: `1px solid ${accent}55`,
          backdropFilter: 'blur(12px)',
          marginBottom: '26px',
        }}
      >
        <span
          style={{
            width: '9px',
            height: '9px',
            borderRadius: '50%',
            backgroundColor: accent,
            boxShadow: `0 0 14px ${accent}`,
          }}
        />
        <span
          className="font-montserrat"
          style={{
            fontSize: '15px',
            fontWeight: 700,
            letterSpacing: '0.28em',
            color: accent,
            textTransform: 'uppercase',
          }}
        >
          {ad.brand} • {ad.badge}
        </span>
      </div>

      {/* Product Name */}
      <div
        className="ad-product-name font-montserrat"
        style={{
          fontSize: '23px',
          fontWeight: 600,
          letterSpacing: '0.24em',
          color: 'rgba(255, 255, 255, 0.78)',
          textTransform: 'uppercase',
          marginBottom: '16px',
        }}
      >
        {ad.productName}
      </div>

      {/* Main Advertising Headline */}
      <h1
        className={headlineFont}
        style={{
          fontSize: headlineFont === 'font-bebas' ? '128px' : '94px',
          lineHeight: headlineFont === 'font-bebas' ? 0.93 : 1.01,
          fontWeight: 800,
          letterSpacing: headlineFont === 'font-playfair' || headlineFont === 'font-cormorant' ? '-0.01em' : '0.02em',
          marginBottom: '26px',
          textShadow: '0 16px 48px rgba(0, 0, 0, 0.65)',
        }}
      >
        <span
          className="ad-headline-line"
          style={{
            display: 'block',
            color: '#ffffff',
          }}
        >
          {line1}
        </span>
        {line2 && (
          <span
            className="ad-headline-line"
            style={{
              display: 'block',
              background: `linear-gradient(120deg, ${accent} 0%, #ffffff 55%, ${secondary} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {line2}
          </span>
        )}
      </h1>

      {/* Decorative Divider */}
      <div
        className="ad-divider-line"
        style={{
          width: '130px',
          height: '3px',
          background: `linear-gradient(90deg, ${accent}, ${secondary})`,
          borderRadius: '999px',
          marginBottom: '26px',
          boxShadow: `0 0 18px ${accent}88`,
        }}
      />

      {/* Promotional Tagline */}
      <p
        className="ad-tagline"
        style={{
          fontSize: '26px',
          lineHeight: 1.48,
          fontWeight: 400,
          color: 'rgba(241, 245, 249, 0.88)',
          maxWidth: '720px',
          marginBottom: '34px',
          textShadow: '0 4px 20px rgba(0, 0, 0, 0.7)',
        }}
      >
        {ad.tagline}
      </p>

      {/* Feature / Spec Pills */}
      {specPills.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: align === 'right' ? 'flex-end' : 'flex-start',
            gap: '14px',
            marginBottom: '40px',
          }}
        >
          {specPills.map((pill, i) => (
            <div
              key={i}
              className="ad-spec-pill"
              style={{
                padding: '10px 20px',
                borderRadius: '10px',
                background: 'rgba(10, 14, 24, 0.56)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                backdropFilter: 'blur(12px)',
                fontSize: '15px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                color: '#f8fafc',
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      )}

      {/* Attractive Call-To-Action */}
      <div className="ad-cta-wrap">
        <div
          className="cta-shimmer-btn font-montserrat"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '18px',
            padding: '20px 38px',
            borderRadius:
              styleVariant === 'editorial' || styleVariant === 'architectural' ? '4px' : '999px',
            background: `linear-gradient(115deg, ${accent} 0%, ${secondary} 100%)`,
            color: '#04060b',
            fontSize: '18px',
            fontWeight: 800,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            boxShadow: `0 14px 44px ${ad.palette.glow}, inset 0 1px 0 rgba(255,255,255,0.45)`,
          }}
        >
          <span>{ad.cta}</span>
          <span style={{ fontSize: '22px', lineHeight: 1 }}>→</span>
        </div>
      </div>
    </div>
  );
}
