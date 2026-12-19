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

interface SignalRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
}

/**
 * Vibrant live "Living Deep-Space & Aurora" 2D Canvas background.
 * - Undulating translucent solar-wind aurora ribbons (teal / cyan / emerald / indigo)
 * - Shaded ringed planet in the upper sky with a live orbiting micro-moon
 * - Curved planetary atmospheric horizon rim with glowing coronal pulse
 * - 3 active telemetry satellites with long fading trails & auto radar pings
 * - Multi-color twinkling starfield + drifting luminous cosmic dust
 * - Frequent shooting stars + mouse comet sparks + click triple-ring sonar burst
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

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let paused = false;

    const stars: Star[] = [];
    const dust: Dust[] = [];
    const meteors: ShootingStar[] = [];
    const rings: SignalRing[] = [];
    const sparks: Spark[] = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, px: -999, py: -999 };

    const tints: Star['tint'][] = ['white', 'white', 'white', 'blue', 'teal', 'gold', 'violet'];

    const seed = () => {
      stars.length = 0;
      const starCount = width < 640 ? 80 : width < 1024 ? 125 : 175;
      for (let i = 0; i < starCount; i++) {
        const depth = 0.25 + Math.random() * 0.75;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + depth * 1.55,
          depth,
          baseAlpha: 0.35 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.025 + Math.random() * 0.045,
          tint: tints[i % tints.length],
        });
      }

      dust.length = 0;
      const dustCount = width < 640 ? 28 : 52;
      for (let i = 0; i < dustCount; i++) {
        dust.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0.14 + Math.random() * 0.32,
          vy: -0.18 - Math.random() * 0.36,
          r: 1.0 + Math.random() * 2.1,
          alpha: 0.22 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
        });
      }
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
    };

    resize();

    const spawnMeteor = (startX?: number, startY?: number) => {
      if (meteors.length >= 4) return;
      const x = startX ?? Math.random() * width * 0.75;
      const y = startY ?? Math.random() * height * 0.38;
      const angle = 0.38 + Math.random() * 0.32;
      const speed = 8.5 + Math.random() * 5;
      const hues = ['45, 212, 191', '56, 189, 248', '167, 139, 250'];
      meteors.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 44 + Math.random() * 24,
        length: 110 + Math.random() * 90,
        hue: hues[Math.floor(Math.random() * hues.length)],
      });
    };

    const drawBackdrop = (t: number, dark: boolean) => {
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      if (dark) {
        sky.addColorStop(0, '#030816');
        sky.addColorStop(0.5, '#07142A');
        sky.addColorStop(1, '#0C213D');
      } else {
        sky.addColorStop(0, '#DFEEFA');
        sky.addColorStop(0.5, '#EFF6FC');
        sky.addColorStop(1, '#DCEAF6');
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Richer breathing cosmic nebulas
      const nebulas = [
        {
          x: width * (0.18 + Math.sin(t * 0.00034) * 0.09),
          y: height * (0.28 + Math.cos(t * 0.00028) * 0.07),
          r: Math.max(width, height) * 0.46,
          dark: ['rgba(20, 184, 166, 0.24)', 'rgba(13, 148, 136, 0.09)'],
          light: ['rgba(20, 184, 166, 0.18)', 'rgba(45, 212, 191, 0.06)'],
        },
        {
          x: width * (0.84 + Math.cos(t * 0.00029) * 0.08),
          y: height * (0.22 + Math.sin(t * 0.00037) * 0.07),
          r: Math.max(width, height) * 0.44,
          dark: ['rgba(56, 189, 248, 0.22)', 'rgba(99, 102, 241, 0.11)'],
          light: ['rgba(56, 189, 248, 0.18)', 'rgba(129, 140, 248, 0.07)'],
        },
        {
          x: width * (0.5 + Math.sin(t * 0.00024 + 1.2) * 0.14),
          y: height * (0.68 + Math.cos(t * 0.00031) * 0.06),
          r: Math.max(width, height) * 0.36,
          dark: ['rgba(139, 92, 246, 0.14)', 'rgba(20, 184, 166, 0.06)'],
          light: ['rgba(99, 102, 246, 0.08)', 'rgba(20, 184, 166, 0.05)'],
        },
      ];

      for (const n of nebulas) {
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
        const palette = dark ? n.dark : n.light;
        grad.addColorStop(0, palette[0]);
        grad.addColorStop(0.5, palette[1]);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }
    };

    const drawAurora = (t: number, dark: boolean) => {
      const ribbons = [
        { baseY: height * 0.34, amp: 52, freq: 0.0028, speed: 0.00075, thickness: 115, c1: dark ? '20, 184, 166' : '13, 148, 136', alpha: dark ? 0.17 : 0.11 },
        { baseY: height * 0.42, amp: 44, freq: 0.0034, speed: -0.00062, thickness: 95, c1: dark ? '56, 189, 248' : '2, 132, 199', alpha: dark ? 0.14 : 0.09 },
        { baseY: height * 0.28, amp: 36, freq: 0.0022, speed: 0.00052, thickness: 85, c1: dark ? '129, 140, 248' : '99, 102, 241', alpha: dark ? 0.11 : 0.065 },
      ];

      const steps = width < 640 ? 22 : 34;
      for (const r of ribbons) {
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const x = (i / steps) * width;
          const wave =
            Math.sin(x * r.freq + t * r.speed) * r.amp +
            Math.cos(x * r.freq * 1.8 - t * r.speed * 0.7) * (r.amp * 0.38);
          const y = r.baseY + wave + pointer.y * 12;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let i = steps; i >= 0; i--) {
          const x = (i / steps) * width;
          const wave =
            Math.sin(x * r.freq + t * r.speed) * r.amp +
            Math.cos(x * r.freq * 1.8 - t * r.speed * 0.7) * (r.amp * 0.38);
          const thicknessMod = 0.7 + 0.35 * Math.sin(x * 0.004 - t * 0.0005);
          const y = r.baseY + wave + r.thickness * thicknessMod + pointer.y * 12;
          ctx.lineTo(x, y);
        }
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, r.baseY - r.amp, 0, r.baseY + r.thickness + r.amp);
        grad.addColorStop(0, `rgba(${r.c1}, 0)`);
        grad.addColorStop(0.35, `rgba(${r.c1}, ${r.alpha})`);
        grad.addColorStop(0.7, `rgba(${r.c1}, ${(r.alpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r.c1}, 0)`);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }
    };

    const drawRingedPlanet = (t: number, dark: boolean) => {
      if (width < 520) return;
      const px = width * 0.87 + pointer.x * -16;
      const py = height * 0.23 + pointer.y * -12 + Math.sin(t * 0.0006) * 6;
      const r = Math.min(width, height) * 0.068;

      ctx.save();
      ctx.translate(px, py);

      // Atmospheric halo
      const glow = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r * 2.5);
      if (dark) {
        glow.addColorStop(0, 'rgba(45, 212, 191, 0.26)');
        glow.addColorStop(0.5, 'rgba(56, 189, 248, 0.1)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
      } else {
        glow.addColorStop(0, 'rgba(13, 148, 136, 0.22)');
        glow.addColorStop(0.55, 'rgba(56, 189, 248, 0.1)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
      }
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, r * 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Back half of ring
      ctx.save();
      ctx.rotate(-0.34);
      ctx.strokeStyle = dark ? 'rgba(94, 234, 212, 0.34)' : 'rgba(13, 148, 136, 0.28)';
      ctx.lineWidth = r * 0.16;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.9, r * 0.44, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = dark ? 'rgba(147, 197, 253, 0.32)' : 'rgba(15, 76, 129, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 2.18, r * 0.52, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Shaded planet body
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

      // Front half of ring
      ctx.save();
      ctx.rotate(-0.34);
      ctx.strokeStyle = dark ? 'rgba(94, 234, 212, 0.48)' : 'rgba(13, 148, 136, 0.38)';
      ctx.lineWidth = r * 0.16;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.9, r * 0.44, 0, 0, Math.PI);
      ctx.stroke();
      ctx.strokeStyle = dark ? 'rgba(204, 251, 241, 0.5)' : 'rgba(15, 76, 129, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 2.18, r * 0.52, 0, 0, Math.PI);
      ctx.stroke();

      // Orbiting micro-moon along the outer ring
      const moonAngle = t * 0.00095;
      const mx = Math.cos(moonAngle) * r * 2.28;
      const my = Math.sin(moonAngle) * r * 0.56;
      ctx.fillStyle = dark ? '#E0F2FE' : '#0F766E';
      ctx.beginPath();
      ctx.arc(mx, my, Math.max(3.2, r * 0.09), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    };

    const drawOrbitalHorizon = (t: number, dark: boolean) => {
      const radius = Math.max(width * 1.15, 1020);
      const cx = width * 0.5 + pointer.x * 16;
      const cy = height + radius - Math.min(height * 0.18, 155);

      const pulse = 0.85 + 0.15 * Math.sin(t * 0.0014);
      const corona = ctx.createRadialGradient(cx, cy, radius - 22, cx, cy, radius + 150);
      if (dark) {
        corona.addColorStop(0, `rgba(45, 212, 191, ${(0.38 * pulse).toFixed(3)})`);
        corona.addColorStop(0.28, `rgba(56, 189, 248, ${(0.18 * pulse).toFixed(3)})`);
        corona.addColorStop(0.6, 'rgba(99, 102, 241, 0.06)');
        corona.addColorStop(1, 'rgba(3, 8, 22, 0)');
      } else {
        corona.addColorStop(0, `rgba(13, 148, 136, ${(0.24 * pulse).toFixed(3)})`);
        corona.addColorStop(0.35, 'rgba(56, 189, 248, 0.12)');
        corona.addColorStop(1, 'rgba(239, 246, 252, 0)');
      }
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 150, Math.PI * 1.12, Math.PI * 1.88);
      ctx.fill();

      ctx.fillStyle = dark ? '#030816' : 'rgba(206, 227, 244, 0.62)';
      ctx.beginPath();
      ctx.arc(cx, cy, radius, Math.PI * 1.12, Math.PI * 1.88);
      ctx.fill();

      ctx.strokeStyle = dark ? 'rgba(94, 234, 212, 0.58)' : 'rgba(13, 148, 136, 0.42)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();

      // 3 active telemetry satellites with long trails & periodic beacon rings
      const orbits = [
        { rx: Math.min(width * 0.54, 640), ry: Math.min(height * 0.17, 138), rot: -0.11, speed: 0.00058, phase: 0.4, color: dark ? '45, 212, 191' : '13, 148, 136' },
        { rx: Math.min(width * 0.45, 530), ry: Math.min(height * 0.22, 185), rot: 0.14, speed: -0.00046, phase: 2.5, color: dark ? '56, 189, 248' : '2, 132, 199' },
        { rx: Math.min(width * 0.36, 420), ry: Math.min(height * 0.12, 102), rot: -0.26, speed: 0.00072, phase: 4.3, color: dark ? '167, 139, 250' : '99, 102, 241' },
      ];
      const orbitCx = width * 0.5 + pointer.x * 12;
      const orbitCy = height * 0.52 + pointer.y * 9;

      for (const o of orbits) {
        ctx.save();
        ctx.translate(orbitCx, orbitCy);
        ctx.rotate(o.rot);

        ctx.setLineDash([4, 9]);
        ctx.strokeStyle = `rgba(${o.color}, ${dark ? 0.18 : 0.16})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, o.rx, o.ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const angle = t * o.speed + o.phase;
        const trailDir = o.speed > 0 ? -1 : 1;
        const trailSteps = 28;
        for (let s = 0; s < trailSteps; s++) {
          const a1 = angle + trailDir * s * 0.03;
          const a2 = angle + trailDir * (s + 1) * 0.03;
          const alpha = (1 - s / trailSteps) * (dark ? 0.72 : 0.48);
          ctx.strokeStyle = `rgba(${o.color}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 2.2 * (1 - s / trailSteps) + 0.4;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a1) * o.rx, Math.sin(a1) * o.ry);
          ctx.lineTo(Math.cos(a2) * o.rx, Math.sin(a2) * o.ry);
          ctx.stroke();
        }

        const sx = Math.cos(angle) * o.rx;
        const sy = Math.sin(angle) * o.ry;

        // Live pulsing radar wave radiating off each satellite
        const ping = ((t * 0.00075 + o.phase) % 1);
        ctx.strokeStyle = `rgba(${o.color}, ${((1 - ping) * (dark ? 0.42 : 0.28)).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(sx, sy, 4 + ping * 22, 0, Math.PI * 2);
        ctx.stroke();

        const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, 16);
        halo.addColorStop(0, `rgba(${o.color}, ${dark ? 0.95 : 0.65})`);
        halo.addColorStop(1, `rgba(${o.color}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(sx, sy, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = dark ? '#FFFFFF' : '#0F766E';
        ctx.beginPath();
        ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    };

    const drawStarsAndDust = (t: number, dark: boolean) => {
      for (const s of stars) {
        const twinkle = 0.45 + 0.55 * Math.sin(t * s.twinkleSpeed * 0.08 + s.phase);
        const alpha = s.baseAlpha * twinkle * (dark ? 1 : 0.5);
        const px = ((s.x - pointer.x * s.depth * 32) % width + width) % width;
        const py = ((s.y - pointer.y * s.depth * 22) % height + height) % height;

        if (dark) {
          const colors: Record<Star['tint'], string> = {
            white: `rgba(241, 245, 249, ${alpha.toFixed(3)})`,
            teal: `rgba(94, 234, 212, ${alpha.toFixed(3)})`,
            blue: `rgba(147, 197, 253, ${alpha.toFixed(3)})`,
            gold: `rgba(253, 224, 71, ${(alpha * 0.88).toFixed(3)})`,
            violet: `rgba(196, 181, 253, ${(alpha * 0.92).toFixed(3)})`,
          };
          ctx.fillStyle = colors[s.tint];
        } else {
          ctx.fillStyle =
            s.tint === 'teal'
              ? `rgba(13, 148, 136, ${(alpha * 0.9).toFixed(3)})`
              : s.tint === 'violet'
              ? `rgba(99, 102, 241, ${(alpha * 0.65).toFixed(3)})`
              : `rgba(15, 76, 129, ${(alpha * 0.55).toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (dark && s.r > 1.75 && twinkle > 0.78) {
          ctx.strokeStyle = `rgba(226, 232, 240, ${(alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(px - 5.5, py);
          ctx.lineTo(px + 5.5, py);
          ctx.moveTo(px, py - 5.5);
          ctx.lineTo(px, py + 5.5);
          ctx.stroke();
        }
      }

      // Drifting glowing cosmic dust particles across every corner
      for (const d of dust) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x > width + 10) d.x = -10;
        if (d.y < -10) d.y = height + 10;

        const shimmer = 0.6 + 0.4 * Math.sin(t * 0.003 + d.phase);
        const a = d.alpha * shimmer * (dark ? 0.95 : 0.55);
        ctx.fillStyle = dark
          ? `rgba(94, 234, 212, ${a.toFixed(3)})`
          : `rgba(13, 148, 136, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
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
        const progress = m.life / m.maxLife;
        const fade = Math.sin(progress * Math.PI);
        const norm = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / norm) * m.length;
        const ty = m.y - (m.vy / norm) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        if (dark) {
          grad.addColorStop(0, `rgba(255, 255, 255, ${(fade * 0.98).toFixed(3)})`);
          grad.addColorStop(0.25, `rgba(${m.hue}, ${(fade * 0.72).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${m.hue}, 0)`);
        } else {
          grad.addColorStop(0, `rgba(${m.hue}, ${(fade * 0.85).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${m.hue}, 0)`);
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.fillStyle = dark ? `rgba(255,255,255,${fade.toFixed(3)})` : `rgba(${m.hue},${fade.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawRingsAndSparks = (dark: boolean) => {
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.r += 3.6;
        if (ring.r >= ring.maxR) {
          rings.splice(i, 1);
          continue;
        }
        const alpha = (1 - ring.r / ring.maxR) * (dark ? 0.65 : 0.45);
        ctx.strokeStyle = `rgba(${ring.color}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life++;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        const a = (1 - sp.life / sp.maxLife) * (dark ? 0.85 : 0.6);
        ctx.fillStyle = dark
          ? `rgba(153, 246, 228, ${a.toFixed(3)})`
          : `rgba(13, 148, 136, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * (1 - sp.life / sp.maxLife * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (motionQuery.matches) {
      drawBackdrop(0, themeRef.current);
      drawAurora(0, themeRef.current);
      drawStarsAndDust(0, themeRef.current);
      drawRingedPlanet(0, themeRef.current);
      drawOrbitalHorizon(0, themeRef.current);
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / width) * 2 - 1;
      pointer.ty = (e.clientY / height) * 2 - 1;

      const dist = Math.hypot(e.clientX - pointer.px, e.clientY - pointer.py);
      if (dist > 14 && sparks.length < 36) {
        pointer.px = e.clientX;
        pointer.py = e.clientY;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 - 0.25,
          life: 0,
          maxLife: 24 + Math.random() * 14,
          r: 1.6 + Math.random() * 1.4,
        });
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.target instanceof Element && e.target.closest('a, button, input, textarea, [role="dialog"]')) {
        return;
      }
      const colors = ['45, 212, 191', '56, 189, 248', '167, 139, 250'];
      colors.forEach((c, idx) => {
        rings.push({
          x: e.clientX,
          y: e.clientY,
          r: 8 + idx * 14,
          maxR: Math.min(width, height) * (0.28 + idx * 0.05),
          color: c,
        });
      });
      spawnMeteor(Math.max(40, e.clientX - 110), Math.max(20, e.clientY - 60));
    };

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        lastMeteor = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    let lastMeteor = performance.now();
    const introTimer = window.setTimeout(() => {
      if (!paused) {
        spawnMeteor(width * 0.1, height * 0.14);
        spawnMeteor(width * 0.42, height * 0.08);
      }
    }, 900);

    const step = (now: number) => {
      if (paused) return;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      if (now - lastMeteor > 2100 + Math.random() * 1400) {
        spawnMeteor();
        lastMeteor = now;
      }

      const dark = themeRef.current;
      drawBackdrop(now, dark);
      drawAurora(now, dark);
      drawStarsAndDust(now, dark);
      drawRingedPlanet(now, dark);
      drawOrbitalHorizon(now, dark);
      drawMeteors(dark);
      drawRingsAndSparks(dark);

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      window.clearTimeout(introTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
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
