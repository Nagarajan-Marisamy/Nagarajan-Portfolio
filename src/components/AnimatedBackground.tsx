/**
 * Vibrant single mode Aurora Spatial 3D Backdrop.
 * - Multi-hue volumetric ambient orbs (cyan, violet, rose, emerald, amber)
 * - Subtle starfield shimmer dots
 * - Animated cyan-to-violet 3D perspective floor grid
 * - 4 colorful floating 3D translucent wireframe cubes
 * Pure GPU CSS animations (0% JS animation loop overhead).
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden spatial-field"
    >
      {/* Twinkling starfield sparkles */}
      <div className="absolute inset-0 star-dots opacity-70" />

      {/* Breathing multi-color volumetric aurora pools */}
      <div
        className="spatial-orb absolute -top-44 -left-36 h-[620px] w-[620px] rounded-full opacity-90"
        style={{
          background: 'radial-gradient(circle, var(--mesh-cyan) 0%, transparent 66%)',
        }}
      />
      <div
        className="spatial-orb absolute top-[12%] -right-40 h-[660px] w-[660px] rounded-full opacity-90"
        style={{
          animationDelay: '-4s',
          background: 'radial-gradient(circle, var(--mesh-violet) 0%, transparent 66%)',
        }}
      />
      <div
        className="spatial-orb absolute -bottom-44 -right-24 h-[580px] w-[580px] rounded-full opacity-85"
        style={{
          animationDelay: '-8s',
          background: 'radial-gradient(circle, var(--mesh-rose) 0%, transparent 66%)',
        }}
      />
      <div
        className="spatial-orb absolute bottom-[10%] left-[8%] h-[500px] w-[500px] rounded-full opacity-80"
        style={{
          animationDelay: '-6s',
          background: 'radial-gradient(circle, var(--mesh-emerald) 0%, transparent 68%)',
        }}
      />
      <div
        className="spatial-orb absolute top-[46%] left-[44%] h-[420px] w-[420px] rounded-full opacity-65"
        style={{
          animationDelay: '-2s',
          background: 'radial-gradient(circle, var(--mesh-amber) 0%, transparent 68%)',
        }}
      />

      {/* Animated colorful 3D perspective floor grid */}
      <div className="horizon-stage">
        <div className="horizon-plane" />
      </div>

      {/* 4 Colorful floating 3D CSS wireframe glass cubes */}
      <div className="hidden md:block">
        <div className="cube-anchor left-[5%] top-[22%]">
          <div className="mini-cube cube-cyan cube-spin-slow">
            <span className="cube-face face-front" />
            <span className="cube-face face-back" />
            <span className="cube-face face-right" />
            <span className="cube-face face-left" />
            <span className="cube-face face-top" />
            <span className="cube-face face-bottom" />
          </div>
        </div>

        <div className="cube-anchor right-[6%] top-[60%]">
          <div className="mini-cube mini-cube-lg cube-violet cube-spin-reverse">
            <span className="cube-face face-front" />
            <span className="cube-face face-back" />
            <span className="cube-face face-right" />
            <span className="cube-face face-left" />
            <span className="cube-face face-top" />
            <span className="cube-face face-bottom" />
          </div>
        </div>

        <div className="cube-anchor left-[12%] bottom-[16%]">
          <div className="mini-cube mini-cube-sm cube-rose cube-spin-mid">
            <span className="cube-face face-front" />
            <span className="cube-face face-back" />
            <span className="cube-face face-right" />
            <span className="cube-face face-left" />
            <span className="cube-face face-top" />
            <span className="cube-face face-bottom" />
          </div>
        </div>

        <div className="cube-anchor right-[14%] top-[18%]">
          <div className="mini-cube mini-cube-sm cube-amber cube-spin-slow">
            <span className="cube-face face-front" />
            <span className="cube-face face-back" />
            <span className="cube-face face-right" />
            <span className="cube-face face-left" />
            <span className="cube-face face-top" />
            <span className="cube-face face-bottom" />
          </div>
        </div>
      </div>
    </div>
  );
}
