import { useEffect, useRef } from 'react';

const COOL = [155, 140, 255];
const WARM = [255, 194, 75];
const SCALE = 0.0016;
const SPEED = 0.9;

function createNoise() {
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  const perm = [...p, ...p];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + t * (b - a);
  const grad = (h, x, y) => {
    const u = h & 1 ? -x : x;
    const v = h & 2 ? -y : y;
    return u + v;
  };

  return (x, y) => {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const u = fade(xf);
    const v = fade(yf);
    const a = perm[X] + Y;
    const b = perm[X + 1] + Y;
    return lerp(
      lerp(grad(perm[a], xf, yf), grad(perm[b], xf - 1, yf), u),
      lerp(grad(perm[a + 1], xf, yf - 1), grad(perm[b + 1], xf - 1, yf - 1), u),
      v,
    );
  };
}

export default function FlowField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const noise = createNoise();
    const lerp = (a, b, t) => a + t * (b - a);

    let width = 0;
    let height = 0;
    let particles = [];
    let t = 0;
    let rafId = null;

    const countForViewport = () =>
      Math.min(900, Math.floor((window.innerWidth * window.innerHeight) / 2200));

    const spawn = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      life: Math.random() * 200,
      c: Math.random(),
    });

    const step = () => {
      ctx.fillStyle = 'rgba(10,11,16,0.055)';
      ctx.fillRect(0, 0, width, height);
      t += 0.0009;

      for (const p of particles) {
        const angle = noise(p.x * SCALE, p.y * SCALE + t) * Math.PI * 2;
        p.x += Math.cos(angle) * SPEED;
        p.y += Math.sin(angle) * SPEED;
        p.life -= 1;

        const r = Math.round(lerp(COOL[0], WARM[0], p.c));
        const g = Math.round(lerp(COOL[1], WARM[1], p.c));
        const b = Math.round(lerp(COOL[2], WARM[2], p.c));
        ctx.fillStyle = `rgba(${r},${g},${b},0.5)`;
        ctx.fillRect(p.x, p.y, 1.4, 1.4);

        if (p.life < 0 || p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
          Object.assign(p, spawn());
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#0A0B10';
      ctx.fillRect(0, 0, width, height);
      particles = Array.from({ length: countForViewport() }, spawn);
      if (reduce) {
        for (let i = 0; i < 600; i += 1) step();
      }
    };

    const loop = () => {
      step();
      rafId = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();
    window.addEventListener('resize', resize);

    if (!reduce) {
      start();
      document.addEventListener('visibilitychange', onVisibilityChange);
    }

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="flow-canvas" aria-hidden="true" />;
}
