import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ADS_DATA, AD_DURATION_MS, TRANSITION_DURATION_MS } from '../data/adsData';
import { ErrorBoundary } from './ErrorBoundary';
import { ThreeStage } from '../three/ThreeStage';
import { AdForeground } from './AdForeground';

import { Ad01Smartphone } from './ads/Ad01Smartphone';
import { Ad02Fashion } from './ads/Ad02Fashion';
import { Ad03Perfume } from './ads/Ad03Perfume';
import { Ad04Food } from './ads/Ad04Food';
import { Ad05Jewellery } from './ads/Ad05Jewellery';
import { Ad06Automobile } from './ads/Ad06Automobile';
import { Ad07Cosmetics } from './ads/Ad07Cosmetics';
import { Ad08Watch } from './ads/Ad08Watch';
import { Ad09Electronics } from './ads/Ad09Electronics';
import { Ad10RealEstate } from './ads/Ad10RealEstate';

const BACKDROP_COMPONENTS = {
  smartphone: Ad01Smartphone,
  fashion: Ad02Fashion,
  perfume: Ad03Perfume,
  food: Ad04Food,
  jewellery: Ad05Jewellery,
  automobile: Ad06Automobile,
  cosmetics: Ad07Cosmetics,
  watch: Ad08Watch,
  electronics: Ad09Electronics,
  realestate: Ad10RealEstate,
};

/**
 * 10 distinct 1-second Framer Motion cinematic transitions matching each ad's personality.
 */
function getTransitionVariants(type) {
  switch (type) {
    case 'depthZoom':
      return {
        initial: { opacity: 0, scale: 1.12 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.92 },
      };
    case 'editorialWipe':
      return {
        initial: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
        animate: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
        exit: { opacity: 0, clipPath: 'inset(0 0 0 100%)' },
      };
    case 'goldenIris':
      return {
        initial: { opacity: 0, clipPath: 'circle(0% at 68% 50%)' },
        animate: { opacity: 1, clipPath: 'circle(150% at 68% 50%)' },
        exit: { opacity: 0, scale: 1.06 },
      };
    case 'flameSweep':
      return {
        initial: { opacity: 0, y: 80, scale: 1.05 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -60 },
      };
    case 'prismFlash':
      return {
        initial: { opacity: 0, filter: 'brightness(2) blur(10px)' },
        animate: { opacity: 1, filter: 'brightness(1) blur(0px)' },
        exit: { opacity: 0, filter: 'brightness(1.6) blur(8px)' },
      };
    case 'velocitySlash':
      return {
        initial: { opacity: 0, x: 180 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -180 },
      };
    case 'silkDissolve':
      return {
        initial: { opacity: 0, scale: 0.95, filter: 'blur(12px)' },
        animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
        exit: { opacity: 0, scale: 1.05, filter: 'blur(10px)' },
      };
    case 'chronographSpin':
      return {
        initial: { opacity: 0, scale: 0.88, rotate: -3 },
        animate: { opacity: 1, scale: 1, rotate: 0 },
        exit: { opacity: 0, scale: 1.08, rotate: 2 },
      };
    case 'holoGlitch':
      return {
        initial: { opacity: 0, clipPath: 'inset(45% 0 45% 0)' },
        animate: { opacity: 1, clipPath: 'inset(0% 0 0% 0)' },
        exit: { opacity: 0, clipPath: 'inset(0 50% 0 50%)' },
      };
    case 'architecturalReveal':
    default:
      return {
        initial: { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
        animate: { opacity: 1, clipPath: 'inset(0% 0 0 0)' },
        exit: { opacity: 0, scale: 1.04 },
      };
  }
}

export function LedBoard() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevAdId, setPrevAdId] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [stageScale, setStageScale] = useState(1);
  const [progress, setProgress] = useState(0);

  const slotStartRef = useRef(performance.now());
  const transitionTimerRef = useRef(null);
  const activeIndexRef = useRef(0);

  // Responsive 1920x1080 16:9 viewport scaling with zero scrolling
  useEffect(() => {
    const updateScale = () => {
      const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
      setStageScale(scale);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    document.addEventListener('fullscreenchange', updateScale);
    return () => {
      window.removeEventListener('resize', updateScale);
      document.removeEventListener('fullscreenchange', updateScale);
    };
  }, []);

  // Preload photographic hero assets immediately on boot
  useEffect(() => {
    ADS_DATA.forEach((ad) => {
      if (ad.imageSrc) {
        const img = new Image();
        img.decoding = 'async';
        img.src = ad.imageSrc;
      }
    });
  }, []);

  // Chrome kiosk convenience: pressing F or clicking the screen toggles fullscreen without any UI chrome
  useEffect(() => {
    const requestKioskFullscreen = () => {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'f' || e.key === 'F') {
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        } else {
          requestKioskFullscreen();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('click', requestKioskFullscreen, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('click', requestKioskFullscreen);
    };
  }, []);

  // Drift-free continuous infinite playback engine + automatic watchdog recovery
  useEffect(() => {
    let rafId = 0;

    const advanceAd = () => {
      const currentIdx = activeIndexRef.current;
      const nextIdx = (currentIdx + 1) % ADS_DATA.length;
      setPrevAdId(ADS_DATA[currentIdx].id);
      setIsTransitioning(true);
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
      slotStartRef.current = performance.now();

      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = setTimeout(() => {
        setIsTransitioning(false);
      }, TRANSITION_DURATION_MS);
    };

    const tick = (now) => {
      const elapsed = now - slotStartRef.current;
      const pct = Math.min(1, Math.max(0, elapsed / AD_DURATION_MS));
      setProgress(pct);

      if (elapsed >= AD_DURATION_MS) {
        advanceAd();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    // Watchdog interval in case background tab throttles requestAnimationFrame
    const watchdog = setInterval(() => {
      const elapsed = performance.now() - slotStartRef.current;
      if (elapsed >= AD_DURATION_MS + 350) {
        advanceAd();
      }
    }, 1000);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(watchdog);
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    };
  }, []);

  const currentAd = ADS_DATA[activeIndex];
  const BackdropComponent = BACKDROP_COMPONENTS[currentAd.id];
  const transitionVariants = getTransitionVariants(currentAd.transitionType);
  const transitionSec = TRANSITION_DURATION_MS / 1000;

  return (
    <main className="led-viewport" aria-label="Digital LED Advertisement Board">
      <div
        className="led-stage"
        style={{
          transform: `scale(${stageScale})`,
        }}
      >
        {/* LAYER 1: Ad Backdrop & Custom Motion Graphics (1s Framer Motion Transition) */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
          <AnimatePresence mode="sync">
            <motion.div
              key={`bg-${currentAd.id}`}
              initial={transitionVariants.initial}
              animate={transitionVariants.animate}
              exit={{
                ...transitionVariants.exit,
                transition: { duration: transitionSec * 0.9, delay: transitionSec * 0.1 },
              }}
              transition={{ duration: transitionSec, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: 'absolute', inset: 0, width: '1920px', height: '1080px' }}
            >
              <ErrorBoundary
                resetKey={currentAd.id}
                autoRecoverMs={1500}
                fallback={
                  <div
                    className="ad-scene"
                    style={{
                      background: `radial-gradient(circle at 70% 50%, ${currentAd.palette.accent}33, #03050a 72%)`,
                    }}
                  />
                }
              >
                <BackdropComponent ad={currentAd} webglFailed={webglFailed} />
              </ErrorBoundary>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* LAYER 2: Persistent Single-Context Three.js 3D Stage */}
        {!webglFailed && (
          <ErrorBoundary
            resetKey={currentAd.id}
            onError={() => setWebglFailed(true)}
            fallback={null}
          >
            <ThreeStage
              activeAdId={currentAd.id}
              prevAdId={prevAdId}
              isTransitioning={isTransitioning}
              onContextLost={() => setWebglFailed(true)}
            />
          </ErrorBoundary>
        )}

        {/* LAYER 3: Foreground GSAP Kinetic Typography & HUD (1s Synchronized Transition) */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 40, pointerEvents: 'none' }}>
          <AnimatePresence mode="sync">
            <motion.div
              key={`fg-${currentAd.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: transitionSec * 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: 'absolute', inset: 0, width: '1920px', height: '1080px' }}
            >
              <ErrorBoundary resetKey={currentAd.id} fallback={null}>
                <AdForeground ad={currentAd} />
              </ErrorBoundary>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Subtle Commercial LED Slot Slate (Read-only display indicator, no interactive controls) */}
        <div className="led-slot-stamp">
          <span
            className="led-live-dot"
            style={{
              backgroundColor: currentAd.palette.accent,
              boxShadow: `0 0 12px ${currentAd.palette.accent}`,
            }}
          />
          <span>
            {String(currentAd.index).padStart(2, '0')} / {String(ADS_DATA.length).padStart(2, '0')}
          </span>
          <span style={{ opacity: 0.45 }}>•</span>
          <span style={{ color: currentAd.palette.accent }}>{currentAd.category.toUpperCase()}</span>
        </div>

        {/* Commercial Micro-LED Matrix & Bezel Vignette */}
        <div className="led-pixel-matrix" />
        <div className="led-bezel-vignette" />

        {/* Sleek 4px Accent Progress Hairline */}
        <div className="led-progress-track">
          <div
            className="led-progress-fill"
            style={{
              width: '100%',
              transform: `scaleX(${progress})`,
              background: `linear-gradient(90deg, ${currentAd.palette.accent}, ${currentAd.palette.secondary})`,
              boxShadow: `0 0 16px ${currentAd.palette.accent}`,
            }}
          />
        </div>
      </div>
    </main>
  );
}
