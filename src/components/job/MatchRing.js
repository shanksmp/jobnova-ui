"use client";

import { useEffect, useMemo, useState } from "react";

export default function MatchRing({
  value, // number 0-100
  size = 78,
  stroke = 6,
  durationMs = 900,
  trackClassName = "text-gray-100",
  progressClassName = "text-lime-400",
}) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));

  const r = useMemo(() => (size - stroke) / 2, [size, stroke]);
  const c = useMemo(() => 2 * Math.PI * r, [r]);
  const cx = size / 2;
  const cy = size / 2;

  // animate: 0 -> clamped
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    // slight delay so it feels like it draws on mount
    const t = setTimeout(() => setAnimatedValue(clamped), 60);
    return () => clearTimeout(t);
  }, [clamped]);

  const dashOffset = useMemo(() => {
    // 0% => full offset (hidden), 100% => 0 offset (full ring)
    return c * (1 - animatedValue / 100);
  }, [c, animatedValue]);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="block">
        {/* track */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="white"
          stroke="currentColor"
          className={trackClassName}
          strokeWidth={stroke}
        />

        {/* progress */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="transparent"
          stroke="currentColor"
          className={progressClassName}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${cx} ${cy})`}
          style={{
            transition: `stroke-dashoffset ${durationMs}ms ease`,
          }}
        />
      </svg>

      {/* center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-xl font-semibold text-gray-900">{clamped}%</div>
        <div className="text-sm text-gray-700">Match</div>
      </div>
    </div>
  );
}
