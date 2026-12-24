/**
 * GPU-accelerated CSS 3D Spatial Backdrop.
 * - Moving 3D perspective horizon grid drifting into depth
 * - Floating translucent 3D glass octahedron/prism silhouettes in the periphery
 * - Breathing ambient studio light pools
 * Pure CSS transform animations (0% JavaScript animation loop overhead).
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden spatial-field"
    >
      {/* Breathing volumetric studio light pools */}
      <div
        className="spatial-orb absolute -top-44 -left-36 h-[580px] w-[580px] rounded-full opacity-80"
        style={{
          background: 'radial-gradient(circle, var(--mesh-1) 0%, transparent 68%)',
        }}
      />
      <div
        className="spatial-orb absolute top-1/5 -right-44 h-[620px] w-[620px] rounded-full opacity-75"
        style={{
          animationDelay: '-5s',
          background: 'radial-gradient(circle, var(--mesh-2) 0%, transparent 68%)',
        }}
      />
      <div
        className="spatial-orb absolute -bottom-48 left-1/3 h-[560px] w-[560px] rounded-full opacity-70"
        style={{
          animationDelay: '-9s',
          background: 'radial-gradient(circle, var(--mesh-3) 0%, transparent 68%)',
        }}
      />

      {/* Animated 3D perspective floor grid drifting smoothly into the horizon */}
      <div className="horizon-stage">
        <div className="horizon-plane" />
      </div>

      {/* Floating 3D CSS wireframe cubes drifting gently at viewport edges */}
      <div className="hidden md:block">
        <div className="cube-anchor left-[6%] top-[24%]">
          <div className="mini-cube cube-spin-slow">
            <span className="cube-face face-front" />
            <span className="cube-face face-back" />
            <span className="cube-face face-right" />
            <span className="cube-face face-left" />
            <span className="cube-face face-top" />
            <span className="cube-face face-bottom" />
          </div>
        </div>

        <div className="cube-anchor right-[7%] top-[62%]">
          <div className="mini-cube mini-cube-lg cube-spin-reverse">
            <span className="cube-face face-front" />
            <span className="cube-face face-back" />
            <span className="cube-face face-right" />
            <span className="cube-face face-left" />
            <span className="cube-face face-top" />
            <span className="cube-face face-bottom" />
          </div>
        </div>

        <div className="cube-anchor left-[14%] bottom-[16%]">
          <div className="mini-cube mini-cube-sm cube-spin-mid">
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
