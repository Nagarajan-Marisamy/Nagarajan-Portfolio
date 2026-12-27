/**
 * GPU-optimized Pastel Aurora Spatial 3D Backdrop.
 * Visually identical to the full Aurora layout, tuned for silky 60-120 FPS:
 * - Static GPU-cached multi-hue Aurora pools & shimmer dots (zero repaint per frame)
 * - Lean animated cyan-to-violet 3D perspective floor grid
 * - All 4 colorful floating 3D translucent wireframe cubes (GPU transform only)
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden spatial-field"
    >
      <div className="absolute inset-0 star-dots opacity-70" />

      <div className="horizon-stage">
        <div className="horizon-plane" />
      </div>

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
