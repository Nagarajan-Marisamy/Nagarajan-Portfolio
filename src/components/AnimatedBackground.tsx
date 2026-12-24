/**
 * Pure CSS Apple style ambient spatial light field.
 * Soft static + slow breathing GPU layer that gives frosted glass real depth
 * with 0% JavaScript animation loop CPU overhead.
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden spatial-field"
    >
      <div
        className="spatial-orb absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full opacity-70"
        style={{
          background: 'radial-gradient(circle, var(--mesh-1) 0%, transparent 70%)',
        }}
      />
      <div
        className="spatial-orb absolute top-1/4 -right-40 h-[580px] w-[580px] rounded-full opacity-70"
        style={{
          animationDelay: '-5s',
          background: 'radial-gradient(circle, var(--mesh-2) 0%, transparent 70%)',
        }}
      />
      <div
        className="spatial-orb absolute -bottom-48 left-1/3 h-[520px] w-[520px] rounded-full opacity-60"
        style={{
          animationDelay: '-9s',
          background: 'radial-gradient(circle, var(--mesh-3) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
