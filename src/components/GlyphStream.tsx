import { useEffect, useRef } from "react";

interface GlyphParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  alpha: number;
  decay: number;
  rotation: number;
  vRot: number;
  color: string;
  isFilled: boolean;
}

interface GlyphStreamProps {
  className?: string;
}

const LABELS = [
  "Designer",
  "UI",
  "UX",
  "Wireframing",
  "Prototyping",
  "Design System",
  "Color Theory",
  "Typography",
  "User Research",
  "User Flows",
  "Figma",
  "Visual Hierarchy",
];

const COLORS = [
  "36, 87, 245",   // Electric Blue (#2457F5)
  "79, 70, 229",   // Indigo
  "14, 165, 233",  // Sky Blue
  "15, 23, 42",    // Slate Dark
];

const GlyphStream = ({ className = "" }: GlyphStreamProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    const particles: GlyphParticle[] = [];
    let lastEmit = 0;
    let lastPos: { x: number; y: number } | null = null;
    let labelIndex = 0;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const spawnTile = (x: number, y: number, vx: number, vy: number, burst = false) => {
      if (particles.length > 60) {
        particles.shift();
      }
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const label = LABELS[labelIndex % LABELS.length];
      labelIndex++;

      particles.push({
        x: x + (Math.random() - 0.5) * (burst ? 16 : 20),
        y: y + (Math.random() - 0.5) * (burst ? 16 : 20),
        vx,
        vy,
        label,
        alpha: burst ? 0.92 : 0.78,
        decay: burst ? 0.013 + Math.random() * 0.007 : 0.011 + Math.random() * 0.006,
        rotation: (Math.random() - 0.5) * 0.24,
        vRot: (Math.random() - 0.5) * 0.015,
        color,
        isFilled: Math.random() > 0.55,
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      const now = performance.now();
      if (now - lastEmit < 65) return;
      lastEmit = now;

      const dx = lastPos ? x - lastPos.x : 0;
      const dy = lastPos ? y - lastPos.y : 0;
      lastPos = { x, y };

      const speedX = Math.max(-3, Math.min(3, dx * 0.07));
      const speedY = Math.max(-2, Math.min(3, dy * 0.07 + 0.55));

      spawnTile(x, y, speedX + (Math.random() - 0.5) * 0.8, speedY + Math.random() * 0.5, false);
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      const count = 8;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
        const speed = 1.6 + Math.random() * 2.2;
        spawnTile(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, true);
      }
    };

    parent.addEventListener("pointermove", handlePointerMove, { passive: true });
    parent.addEventListener("pointerdown", handlePointerDown, { passive: true });

    const drawRoundedRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '600 12px "Geist", -apple-system, BlinkMacSystemFont, sans-serif';

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04; // gentle liquid gravity
        p.vx *= 0.985;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        const textWidth = ctx.measureText(p.label).width;
        const pillW = textWidth + 22;
        const pillH = 26;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        drawRoundedRect(-pillW / 2, -pillH / 2, pillW, pillH, pillH / 2);

        if (p.isFilled) {
          ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${(p.alpha * 0.85).toFixed(3)})`;
          ctx.fill();
        }

        ctx.strokeStyle = `rgba(${p.color}, ${(p.alpha * 0.35).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * 0.95).toFixed(3)})`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.label, 0, 0.5);

        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      parent.removeEventListener("pointermove", handlePointerMove);
      parent.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return <canvas ref={canvasRef} className={`hero-glyph-stream ${className}`} aria-hidden="true" />;
};

export default GlyphStream;
