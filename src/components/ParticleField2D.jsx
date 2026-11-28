import React, { useEffect, useRef } from 'react';

/**
 * Hardware-accelerated 2D Canvas atmospheric particle & light-streak layer.
 * Renders crisp bokeh, sparks, or velocity streaks calibrated to 1920x1080.
 */
export function ParticleField2D({
  color = '#38bdf8',
  secondaryColor = '#ffffff',
  mode = 'bokeh', // 'bokeh' | 'embers' | 'streaks' | 'dust' | 'sparkle'
  count = 55,
  opacity = 0.75,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const W = 1920;
    const H = 1080;
    canvas.width = W;
    canvas.height = H;

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r:
        mode === 'bokeh'
          ? 2 + Math.random() * 7
          : mode === 'streaks'
            ? 1.5 + Math.random() * 2.5
            : 1 + Math.random() * 3.5,
      vx:
        mode === 'streaks'
          ? -(14 + Math.random() * 26)
          : (Math.random() - 0.5) * (mode === 'embers' ? 1.4 : 0.7),
      vy:
        mode === 'embers'
          ? -(1.8 + Math.random() * 3.2)
          : mode === 'streaks'
            ? (Math.random() - 0.5) * 0.4
            : (Math.random() - 0.5) * 0.5 - 0.15,
      alpha: 0.25 + Math.random() * 0.75,
      phase: Math.random() * Math.PI * 2,
      len: 80 + Math.random() * 260,
      useSecondary: i % 3 === 0,
    }));

    const render = (now) => {
      ctx.clearRect(0, 0, W, H);
      const t = now * 0.001;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (mode === 'embers') {
          p.x += Math.sin(t * 2 + p.phase) * 0.7;
        }

        if (p.x < -300) p.x = W + 60;
        if (p.x > W + 120) p.x = -60;
        if (p.y < -60) p.y = H + 40;
        if (p.y > H + 60) p.y = -40;

        const twinkle = 0.55 + 0.45 * Math.sin(t * 2.4 + p.phase);
        const c = p.useSecondary ? secondaryColor : color;

        ctx.save();
        ctx.globalAlpha = p.alpha * twinkle * opacity;

        if (mode === 'streaks') {
          const grad = ctx.createLinearGradient(p.x, p.y, p.x + p.len, p.y);
          grad.addColorStop(0, c);
          grad.addColorStop(1, 'transparent');
          ctx.strokeStyle = grad;
          ctx.lineWidth = p.r;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.len, p.y);
          ctx.stroke();
        } else if (mode === 'sparkle') {
          ctx.fillStyle = c;
          ctx.translate(p.x, p.y);
          ctx.rotate(t * 0.8 + p.phase);
          const s = p.r * 2.6 * twinkle;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.22, -s * 0.22);
          ctx.lineTo(s, 0);
          ctx.lineTo(s * 0.22, s * 0.22);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.22, s * 0.22);
          ctx.lineTo(-s, 0);
          ctx.lineTo(-s * 0.22, -s * 0.22);
          ctx.closePath();
          ctx.fill();
        } else {
          const rad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
          rad.addColorStop(0, c);
          rad.addColorStop(1, 'transparent');
          ctx.fillStyle = rad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [color, secondaryColor, mode, count, opacity]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '1920px',
        height: '1080px',
        pointerEvents: 'none',
      }}
    />
  );
}
