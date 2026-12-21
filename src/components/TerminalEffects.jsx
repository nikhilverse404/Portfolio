import { useEffect, useRef } from "react";

/**
 * Subtle monochromatic particle burst shown inside the terminal for `secret`.
 */
export function ParticleBurst({ active, reducedMotion, onComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    if (reducedMotion) {
      const id = window.setTimeout(() => onComplete?.(), 400);
      return () => window.clearTimeout(id);
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };
    resize();

    const count = 44;
    const cx = canvas.width * 0.5;
    const cy = canvas.height * 0.45;
    const particles = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.6 + Math.random() * 2.2;
      return {
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.4,
        radius: 1 + Math.random() * 2,
        alpha: 0.45 + Math.random() * 0.45,
        mint: Math.random() > 0.62,
      };
    });

    const duration = 2000;
    const start = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        const opacity = p.alpha * (1 - progress);
        ctx.fillStyle = p.mint
          ? `rgba(167, 216, 194, ${opacity.toFixed(3)})`
          : `rgba(245, 245, 245, ${opacity.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        onComplete?.();
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [active, reducedMotion, onComplete]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="term-effect-canvas" aria-hidden="true" />;
}

/**
 * Subtle muted mint-green character rain shown inside the terminal for `matrix`.
 * Stops automatically after 5 seconds or immediately on Escape.
 */
export function MatrixRain({ active, reducedMotion, onComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    if (reducedMotion) {
      const id = window.setTimeout(() => onComplete?.(), 800);
      return () => window.clearTimeout(id);
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const fontSize = 13;
    const chars = "01アイウエオカキクケコ{}[]<>/\\=+-*#";

    let cols = 1;
    let drops = [];

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
      cols = Math.max(1, Math.floor(canvas.width / fontSize));
      drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -18));
    };
    setup();

    const duration = 5000;
    const start = performance.now();
    let frameId = 0;
    let lastStep = 0;

    const tick = (now) => {
      const elapsed = now - start;
      if (elapsed >= duration) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        onComplete?.();
        return;
      }

      if (now - lastStep >= 48) {
        lastStep = now;
        ctx.fillStyle = "rgba(16, 18, 22, 0.16)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = `${fontSize}px "DM Mono", monospace`;

        for (let i = 0; i < drops.length; i += 1) {
          const ch = chars[Math.floor(Math.random() * chars.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;
          const isHead = Math.random() > 0.85;
          ctx.fillStyle = isHead ? "rgba(110, 231, 183, 0.85)" : "rgba(167, 216, 194, 0.38)";
          ctx.fillText(ch, x, y);

          if (y > canvas.height && Math.random() > 0.96) {
            drops[i] = 0;
          }
          drops[i] += 1;
        }
      }

      frameId = window.requestAnimationFrame(tick);
    };

    ctx.fillStyle = "rgba(16, 18, 22, 0.92)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [active, reducedMotion, onComplete]);

  if (!active) return null;
  return (
    <div className="term-matrix-overlay" aria-live="polite">
      <canvas ref={canvasRef} className="term-effect-canvas term-matrix-canvas" aria-hidden="true" />
      <span className="term-matrix-hint">Press Esc to exit</span>
    </div>
  );
}
