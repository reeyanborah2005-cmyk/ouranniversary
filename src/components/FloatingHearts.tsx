import { useEffect, useMemo, useState } from "react";

/**
 * Continuous background animation of 3D-looking bubble hearts floating upward.
 * Each heart gets a random size, speed, rotation, opacity and horizontal position
 * so the movement feels organic.
 *
 * To change how many hearts appear, edit HEART_COUNT below.
 */
const HEART_COUNT = 26;

type Heart = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  rotateFrom: number;
  rotateTo: number;
};

function makeHearts(): Heart[] {
  return Array.from({ length: HEART_COUNT }, (_, id) => ({
    id,
    left: Math.random() * 100,
    size: 14 + Math.random() * 42,
    duration: 12 + Math.random() * 18,
    delay: Math.random() * 20,
    opacity: 0.25 + Math.random() * 0.5,
    rotateFrom: -60 + Math.random() * 40,
    rotateTo: -20 + Math.random() * 90,
  }));
}

export function FloatingHearts() {
  // Generated on the client only, so server and browser markup always match.
  const [mounted, setMounted] = useState(false);
  const hearts = useMemo(makeHearts, []);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {hearts.map((h) => (
        <div
          key={h.id}
          className="floating-heart"
          style={
            {
              left: `${h.left}%`,
              width: `${h.size}px`,
              height: `${h.size}px`,
              animationDuration: `${h.duration}s`,
              animationDelay: `-${h.delay}s`,
              "--o": h.opacity,
              "--s": 1,
              "--r0": `${h.rotateFrom}deg`,
              "--r1": `${h.rotateTo}deg`,
            } as React.CSSProperties
          }
        >
          <div className="bubble-heart">
            <span />
          </div>
        </div>
      ))}
    </div>
  );
}
