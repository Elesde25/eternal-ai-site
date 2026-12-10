import { useEffect, useRef } from 'react';

type P = { x: number; y: number; z: number; a: number; s: number; tw: number };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Pre-tinted radial sprites instead of per-point gradients: cheap bloom. */
function makeSprite(rgb: [number, number, number]) {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g2 = c.getContext('2d')!;
  const grad = g2.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},1)`);
  grad.addColorStop(0.06, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.9)`);
  grad.addColorStop(0.18, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.26)`);
  grad.addColorStop(0.5, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.05)`);
  grad.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
  g2.fillStyle = grad;
  g2.fillRect(0, 0, size, size);
  return c;
}

/**
 * The hero ring: a torus of light sampled as points, tilted into perspective
 * and lit by depth. Canvas 2D only, no libraries.
 */
export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Depth palette: deep ember → gold → bone.
    const PALETTE: [number, number, number][] = [
      [120, 62, 24],
      [168, 96, 44],
      [206, 134, 68],
      [226, 166, 98],
      [238, 196, 138],
      [248, 222, 182],
      [255, 245, 232],
    ];
    const sprites = PALETTE.map(makeSprite);

    let w = 0;
    let h = 0;

    const ring: P[] = [];
    const dust: P[] = [];
    const R = 1;
    const r = 0.3;

    // Torus surface — a clear ribbon of structure, not a cloud.
    for (let i = 0; i < 5200; i++) {
      const u = Math.random() * Math.PI * 2;
      const v = Math.random() * Math.PI * 2;
      const jr = r * (0.93 + Math.random() * 0.14);
      const x = (R + jr * Math.cos(v)) * Math.cos(u);
      const y = (R + jr * Math.cos(v)) * Math.sin(u);
      const z = jr * Math.sin(v);
      ring.push({
        x,
        y: y + (Math.random() - 0.5) * 0.01,
        z: z * 1.15,
        a: 0.5 + Math.random() * 0.5,
        s: 0.85 + Math.random() * 1.2,
        tw: Math.random() * Math.PI * 2,
      });
    }

    // Loose dust shell for atmosphere.
    for (let i = 0; i < 340; i++) {
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      const rad = 1.3 + Math.random() * 0.95;
      dust.push({
        x: rad * Math.sin(ph) * Math.cos(th),
        y: rad * Math.sin(ph) * Math.sin(th),
        z: rad * Math.cos(ph) * 0.85,
        a: 0.1 + Math.random() * 0.3,
        s: 0.5 + Math.random() * 0.9,
        tw: Math.random() * Math.PI * 2,
      });
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize);

    let raf = 0;
    let start = 0;

    const draw = (now: number) => {
      if (!start) start = now;
      const t = reduce ? 3.2 : (now - start) / 1000;

      pointer.x = lerp(pointer.x, pointer.tx, 0.04);
      pointer.y = lerp(pointer.y, pointer.ty, 0.04);

      ctx.clearRect(0, 0, w, h);

      const wide = w > 900;
      const cx = wide ? w * 0.7 : w * 0.5;
      const cy = wide ? h * 0.52 : h * 0.4;
      const base = Math.min(w, h) * (wide ? 0.31 : 0.4);
      const breathe = 1 + Math.sin(t * 0.5) * 0.016;

      const spin = t * 0.15 + pointer.x * 0.4;
      const tiltX = -1.0 + pointer.y * 0.16 + Math.sin(t * 0.29) * 0.025;
      const tiltZ = -0.2 + Math.sin(t * 0.19) * 0.02;

      const cosY = Math.cos(spin);
      const sinY = Math.sin(spin);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosZ = Math.cos(tiltZ);
      const sinZ = Math.sin(tiltZ);

      const plot = (p: P, fade: number) => {
        let x = p.x * cosY - p.z * sinY;
        let z = p.x * sinY + p.z * cosY;
        let y = p.y;
        const y2 = y * cosX - z * sinX;
        z = y * sinX + z * cosX;
        y = y2;
        const x2 = x * cosZ - y * sinZ;
        y = x * sinZ + y * cosZ;
        x = x2;

        const persp = 3.2 / (3.2 - z * 0.85);
        const sx = cx + x * base * persp * breathe;
        const sy = cy + y * base * persp * breathe;
        const depth = Math.max(0, Math.min(1, (z + 1.32) / 2.64));
        const twinkle = 0.85 + Math.sin(t * 0.9 + p.tw) * 0.15;

        const alpha =
          (0.04 + Math.pow(depth, 2.4) * 0.95) * p.a * twinkle * fade * persp * 0.95;
        if (alpha < 0.005) return;

        const size = (1.5 + Math.pow(depth, 1.7) * 6.5) * p.s * persp * 0.75;
        const spriteIdx = Math.min(
          sprites.length - 1,
          Math.max(0, Math.round(depth * (sprites.length - 1))),
        );
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.drawImage(sprites[spriteIdx], sx - size / 2, sy - size / 2, size, size);
      };

      ctx.globalCompositeOperation = 'lighter';

      // Very soft haze behind the structure; the middle stays dark.
      const glow = ctx.createRadialGradient(cx, cy, base * 0.3, cx, cy, base * 1.7);
      glow.addColorStop(0, 'rgba(224,174,117,0.035)');
      glow.addColorStop(0.5, 'rgba(196,124,62,0.05)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = glow;
      ctx.fillRect(cx - base * 1.8, cy - base * 1.8, base * 3.6, base * 3.6);

      // Structural halo lines.
      ctx.strokeStyle = 'rgba(224,174,117,0.11)';
      ctx.lineWidth = 1;
      for (let k = 0; k < 2; k++) {
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          (base * 1.42 + k * 22) * breathe,
          (base * 1.42 + k * 22) * 0.5 * breathe,
          -0.2,
          0,
          Math.PI * 2,
        );
        ctx.globalAlpha = 0.55 - k * 0.24;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      for (let i = 0; i < dust.length; i++) plot(dust[i], 0.45);

      const sorted = [...ring].sort((a, b) => a.z - b.z);
      for (let i = 0; i < sorted.length; i++) plot(sorted[i], 1);

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const loop = (now: number) => {
      draw(now);
      if (!reduce) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
