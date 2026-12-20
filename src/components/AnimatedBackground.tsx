import { useEffect, useRef } from 'react';

interface LiveBackgroundProps {
  isDark: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  depth: number;
  baseAlpha: number;
  phase: number;
  twinkleSpeed: number;
  tint: 'white' | 'teal' | 'blue' | 'gold' | 'violet';
}

interface Dust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
  hue: string;
}

const TARGET_FRAME_MS = 1000 / 30;

/**
 * Optimized "Deep-Space & Aurora" 2D Canvas background.
 * - Pre-renders static sky gradient & nebulas onto an offscreen canvas on resize/theme change
 * - Renders a single crisp static frame on mobile (< 768px), low-end devices, or reduced motion
 * - Caps desktop animation to ~30 FPS and pauses when tab is hidden
 * - Clean, distraction-free atmosphere (no noisy cursor sparks or click ripples)
 */
export function AnimatedBackground({ isDark }: LiveBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(isDark);

  useEffect(() => {
    themeRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const backdropCanvas = document.createElement('canvas');
    const backdropCtx = backdropCanvas.getContext('2d');

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let paused = false;
    let renderedTheme = themeRef.current;

    const stars: Star[] = [];
    const dust: Dust[] = [];
    const meteors: ShootingStar[] = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const tints: Star['tint'][] = ['white', 'white', 'white', 'blue', 'teal', 'gold', 'violet'];

    const isLowPowerDevice = () => {
      const cores = navigator.hardwareConcurrency ?? 4;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
      return window.innerWidth < 768 || cores <= 4 || memory <= 4;
    };

    const seed = () => {
      stars.length = 0;
      const starCount = width < 640 ? 60 : width < 1024 ? 95 : 135;
      for (let i = 0; i < starCount; i++) {
        const depth = 0.25 + Math.random() * 0.75;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + depth * 1.4,
          depth,
          baseAlpha: 0.32 + Math.random() * 0.62,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.02 + Math.random() * 0.04,
          tint: tints[i % tints.length],
        });
      }

      dust.length = 0;
      const dustCount = width < 640 ? 16 : 32;
      for (let i = 0; i < dustCount; i++) {
        dust.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0.14 + Math.random() * 0.28,
          vy: -0.18 - Math.random() * 0.3,
          r: 0.9 + Math.random() * 1.8,
          alpha: 0.18 + Math.random() * 0.35,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const renderStaticBackdrop = (dark: boolean) => {
      if (!backdropCtx || width === 0 || height === 0) return;
      backdropCanvas.width = width;
      backdropCanvas.height = height;

      const sky = backdropCtx.createLinearGradient(0, 0, 0, height);
      if (dark) {
        sky.addColorStop(0, '#030816');
        sky.addColorStop(0.5, '#07142A');
        sky.addColorStop(1, '#0C213D');
      } else {
        sky.addColorStop(0, '#DFEEFA');
        sky.addColorStop(0.5, '#EFF6FC');
        sky.addColorStop(1, '#DCEAF6');
      }
      backdropCtx.fillStyle = sky;
      backdropCtx.fillRect(0, 0, width, height);

      const nebulas = [
        {
          x: width * 0.18,
          y: height * 0.28,
          r: Math.max(width, height) * 0.45,
          dark: ['rgba(20, 184, 166, 0.2)', 'rgba(13, 148, 136, 0.08)'],
          light: ['rgba(20, 184, 166, 0.15)', 'rgba(45, 212, 191, 0.05)'],
        },
        {
          x: width * 0.84,
          y: height * 0.22,
          r: Math.max(width, height) * 0.42,
          dark: ['rgba(56, 189, 248, 0.18)', 'rgba(99, 102, 241, 0.09)'],
          light: ['rgba(56, 189, 248, 0.14)', 'rgba(129, 140, 248, 0.06)'],
        },
        {
          x: width * 0.5,
          y: height * 0.68,
          r: Math.max(width, height) * 0.35,
          dark: ['rgba(139, 92, 246, 0.11)', 'rgba(20, 184, 166, 0.05)'],
          light: ['rgba(99, 102, 246, 0.07)', 'rgba(20, 184, 166, 0.04)'],
        },
      ];

      for (const n of nebulas) {
        const grad = backdropCtx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
        const palette = dark ? n.dark : n.light;
        grad.addColorStop(0, palette[0]);
        grad.addColorStop(0.5, palette[1]);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        backdropCtx.fillStyle = grad;
        backdropCtx.fillRect(0, 0, width, height);
      }

      renderedTheme = dark;
    };

    const drawAurora = (t: number, dark: boolean) => {
      const ribbons = [
        { baseY: height * 0.34, amp: 46, freq: 0.0028, speed: 0.00065, thickness: 105, c1: dark ? '20, 184, 166' : '13, 148, 136', alpha: dark ? 0.14 : 0.09 },
        { baseY: height * 0.42, amp: 38, freq: 0.0034, speed: -0.00052, thickness: 86, c1: dark ? '56, 189, 248' : '2, 132, 199', alpha: dark ? 0.11 : 0.075 },
      ];

      const steps = width < 640 ? 18 : 26;
      for (const r of ribbons) {
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const x = (i / steps) * width;
          const wave =
            Math.sin(x * r.freq + t * r.speed) * r.amp +
            Math.cos(x * r.freq * 1.8 - t * r.speed * 0.7) * (r.amp * 0.34);
          const y = r.baseY + wave + pointer.y * 8;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let i = steps; i >= 0; i--) {
          const x = (i / steps) * width;
          const wave =
            Math.sin(x * r.freq + t * r.speed) * r.amp +
            Math.cos(x * r.freq * 1.8 - t * r.speed * 0.7) * (r.amp * 0.34);
          const thicknessMod = 0.72 + 0.3 * Math.sin(x * 0.004 - t * 0.00045);
          const y = r.baseY + wave + r.thickness * thicknessMod + pointer.y * 8;
          ctx.lineTo(x, y);
        }
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, r.baseY - r.amp, 0, r.baseY + r.thickness + r.amp);
        grad.addColorStop(0, `rgba(${r.c1}, 0)`);
        grad.addColorStop(0.35, `rgba(${r.c1}, ${r.alpha})`);
        grad.addColorStop(0.7, `rgba(${r.c1}, ${(r.alpha * 0.4).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r.c1}, 0)`);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }
    };

    const drawRingedPlanet = (t: number, dark: boolean) => {
      if (width < 520) return;
      const px = width * 0.87 + pointer.x * -12;
      const py = height * 0.23 + pointer.y * -9 + Math.sin(t * 0.00055) * 5;
      const r = Math.min(width, height) * 0.064;

      ctx.save();
      ctx.translate(px, py);

      const glow = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r * 2.3);
      glow.addColorStop(0, dark ? 'rgba(45, 212, 191, 0.22)' : 'rgba(13, 148, 136, 0.18)');
      glow.addColorStop(0.5, dark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(56, 189, 248, 0.08)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, r * 2.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.rotate(-0.34);
      ctx.strokeStyle = dark ? 'rgba(94, 234, 212, 0.3)' : 'rgba(13, 148, 136, 0.25)';
      ctx.lineWidth = r * 0.15;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.9, r * 0.44, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const body = ctx.createRadialGradient(-r * 0.38, -r * 0.36, r * 0.1, 0, 0, r);
      if (dark) {
        body.addColorStop(0, '#5EEAD4');
        body.addColorStop(0.32, '#0F766E');
        body.addColorStop(0.75, '#0B1E38');
        body.addColorStop(1, '#040914');
      } else {
        body.addColorStop(0, '#CCFBF1');
        body.addColorStop(0.38, '#2DD4BF');
        body.addColorStop(0.82, '#0E7490');
        body.addColorStop(1, '#0C4A6E');
      }
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.rotate(-0.34);
      ctx.strokeStyle = dark ? 'rgba(94, 234, 212, 0.44)' : 'rgba(13, 148, 136, 0.34)';
      ctx.lineWidth = r * 0.15;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.9, r * 0.44, 0, 0, Math.PI);
      ctx.stroke();

      const moonAngle = t * 0.00085;
      ctx.fillStyle = dark ? '#E0F2FE' : '#0F766E';
      ctx.beginPath();
      ctx.arc(Math.cos(moonAngle) * r * 2.24, Math.sin(moonAngle) * r * 0.54, Math.max(3, r * 0.085), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    };

    const drawOrbitalHorizon = (t: number, dark: boolean) => {
      const radius = Math.max(width * 1.15, 1020);
      const cx = width * 0.5 + pointer.x * 12;
      const cy = height + radius - Math.min(height * 0.17, 145);

      const pulse = 0.88 + 0.12 * Math.sin(t * 0.0012);
      const corona = ctx.createRadialGradient(cx, cy, radius - 20, cx, cy, radius + 135);
      if (dark) {
        corona.addColorStop(0, `rgba(45, 212, 191, ${(0.32 * pulse).toFixed(3)})`);
        corona.addColorStop(0.3, `rgba(56, 189, 248, ${(0.14 * pulse).toFixed(3)})`);
        corona.addColorStop(1, 'rgba(3, 8, 22, 0)');
      } else {
        corona.addColorStop(0, `rgba(13, 148, 136, ${(0.2 * pulse).toFixed(3)})`);
        corona.addColorStop(0.35, 'rgba(56, 189, 248, 0.1)');
        corona.addColorStop(1, 'rgba(239, 246, 252, 0)');
      }
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 135, Math.PI * 1.14, Math.PI * 1.86);
      ctx.fill();

      ctx.fillStyle = dark ? '#030816' : 'rgba(206, 227, 244, 0.58)';
      ctx.beginPath();
      ctx.arc(cx, cy, radius, Math.PI * 1.14, Math.PI * 1.86);
      ctx.fill();

      ctx.strokeStyle = dark ? 'rgba(94, 234, 212, 0.48)' : 'rgba(13, 148, 136, 0.36)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();

      // 2 lightweight orbital telemetry arcs (reduced segments for smooth 30fps)
      const orbits = [
        { rx: Math.min(width * 0.52, 620), ry: Math.min(height * 0.17, 134), rot: -0.11, speed: 0.0005, phase: 0.4, color: dark ? '45, 212, 191' : '13, 148, 136' },
        { rx: Math.min(width * 0.42, 490), ry: Math.min(height * 0.2, 170), rot: 0.14, speed: -0.00042, phase: 2.5, color: dark ? '56, 189, 248' : '2, 132, 199' },
      ];
      const orbitCx = width * 0.5 + pointer.x * 10;
      const orbitCy = height * 0.52 + pointer.y * 7;

      for (const o of orbits) {
        ctx.save();
        ctx.translate(orbitCx, orbitCy);
        ctx.rotate(o.rot);

        ctx.setLineDash([4, 10]);
        ctx.strokeStyle = `rgba(${o.color}, ${dark ? 0.15 : 0.14})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, o.rx, o.ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const angle = t * o.speed + o.phase;
        const trailDir = o.speed > 0 ? -1 : 1;
        const startA = angle + trailDir * 0.48;
        const grad = ctx.createLinearGradient(
          Math.cos(angle) * o.rx,
          Math.sin(angle) * o.ry,
          Math.cos(startA) * o.rx,
          Math.sin(startA) * o.ry
        );
        grad.addColorStop(0, `rgba(${o.color}, ${dark ? 0.72 : 0.45})`);
        grad.addColorStop(1, `rgba(${o.color}, 0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          o.rx,
          o.ry,
          0,
          trailDir < 0 ? startA : angle,
          trailDir < 0 ? angle : startA
        );
        ctx.stroke();

        const sx = Math.cos(angle) * o.rx;
        const sy = Math.sin(angle) * o.ry;
        ctx.fillStyle = dark ? '#FFFFFF' : '#0F766E';
        ctx.beginPath();
        ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const drawStarsAndDust = (t: number, dark: boolean, advanceDust: boolean) => {
      for (const s of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(t * s.twinkleSpeed * 0.08 + s.phase);
        const alpha = s.baseAlpha * twinkle * (dark ? 1 : 0.45);
        const px = ((s.x - pointer.x * s.depth * 24) % width + width) % width;
        const py = ((s.y - pointer.y * s.depth * 18) % height + height) % height;

        if (dark) {
          const colors: Record<Star['tint'], string> = {
            white: `rgba(241, 245, 249, ${alpha.toFixed(3)})`,
            teal: `rgba(94, 234, 212, ${alpha.toFixed(3)})`,
            blue: `rgba(147, 197, 253, ${alpha.toFixed(3)})`,
            gold: `rgba(253, 224, 71, ${(alpha * 0.85).toFixed(3)})`,
            violet: `rgba(196, 181, 253, ${(alpha * 0.88).toFixed(3)})`,
          };
          ctx.fillStyle = colors[s.tint];
        } else {
          ctx.fillStyle =
            s.tint === 'teal'
              ? `rgba(13, 148, 136, ${(alpha * 0.85).toFixed(3)})`
              : `rgba(15, 76, 129, ${(alpha * 0.5).toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const d of dust) {
        if (advanceDust) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x > width + 10) d.x = -10;
          if (d.y < -10) d.y = height + 10;
        }
        const shimmer = 0.65 + 0.35 * Math.sin(t * 0.0025 + d.phase);
        const a = d.alpha * shimmer * (dark ? 0.85 : 0.45);
        ctx.fillStyle = dark
          ? `rgba(94, 234, 212, ${a.toFixed(3)})`
          : `rgba(13, 148, 136, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const spawnMeteor = () => {
      if (meteors.length >= 2) return;
      const x = Math.random() * width * 0.72;
      const y = Math.random() * height * 0.34;
      const angle = 0.38 + Math.random() * 0.28;
      const speed = 11 + Math.random() * 5;
      const hues = ['45, 212, 191', '56, 189, 248'];
      meteors.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 28 + Math.random() * 14,
        length: 105 + Math.random() * 70,
        hue: hues[Math.floor(Math.random() * hues.length)],
      });
    };

    const drawMeteors = (dark: boolean) => {
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life++;
        if (m.life >= m.maxLife) {
          meteors.splice(i, 1);
          continue;
        }
        const fade = Math.sin((m.life / m.maxLife) * Math.PI);
        const norm = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / norm) * m.length;
        const ty = m.y - (m.vy / norm) * m.length;
        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, dark ? `rgba(255,255,255,${(fade * 0.92).toFixed(3)})` : `rgba(${m.hue},${(fade * 0.7).toFixed(3)})`);
        grad.addColorStop(0.3, `rgba(${m.hue},${(fade * 0.58).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${m.hue},0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      }
    };

    const drawFrame = (now: number, advanceDust: boolean) => {
      const dark = themeRef.current;
      if (dark !== renderedTheme) renderStaticBackdrop(dark);
      ctx.drawImage(backdropCanvas, 0, 0, width, height);
      drawAurora(now, dark);
      drawStarsAndDust(now, dark, advanceDust);
      drawRingedPlanet(now, dark);
      drawOrbitalHorizon(now, dark);
      if (advanceDust) drawMeteors(dark);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      renderStaticBackdrop(themeRef.current);
      if (motionQuery.matches || isLowPowerDevice()) {
        drawFrame(0, false);
      }
    };

    resize();

    // Re-draw static backdrop whenever theme changes on static-mode devices
    const themeObserver = new MutationObserver(() => {
      const dark = document.documentElement.classList.contains('dark');
      themeRef.current = dark;
      renderStaticBackdrop(dark);
      if (motionQuery.matches || isLowPowerDevice()) {
        drawFrame(0, false);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    if (motionQuery.matches || isLowPowerDevice()) {
      window.addEventListener('resize', resize, { passive: true });
      return () => {
        themeObserver.disconnect();
        window.removeEventListener('resize', resize);
      };
    }

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / width) * 2 - 1;
      pointer.ty = (e.clientY / height) * 2 - 1;
    };

    let lastFrame = 0;
    let lastMeteor = performance.now();

    const step = (now: number) => {
      if (paused) return;
      if (now - lastFrame >= TARGET_FRAME_MS) {
        lastFrame = now;
        pointer.x += (pointer.tx - pointer.x) * 0.08;
        pointer.y += (pointer.ty - pointer.y) * 0.08;

        if (now - lastMeteor > 4200 + Math.random() * 2400) {
          spawnMeteor();
          lastMeteor = now;
        }
        drawFrame(now, true);
      }
      rafId = requestAnimationFrame(step);
    };

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        lastFrame = 0;
        lastMeteor = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
