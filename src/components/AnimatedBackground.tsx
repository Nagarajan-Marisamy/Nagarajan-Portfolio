/**
 * Flat architectural dot grid backdrop.
 * Zero JavaScript animation loop and zero background gradients for 0% idle CPU.
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 bg-[var(--bg-page)] architectural-dots"
    />
  );
}
