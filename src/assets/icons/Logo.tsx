interface LogoProps {
  className?: string;
}

function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 180) * (60 * i);
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");
}

export default function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="Tech Hive Innovations logo"
    >
      <polygon
        points={hexPoints(15, 14, 10)}
        fill="var(--color-accent-green)"
        opacity="0.92"
      />
      <polygon
        points={hexPoints(14, 27, 10)}
        fill="var(--color-accent-orange)"
        opacity="0.92"
      />
      <polygon
        points={hexPoints(26, 21, 10)}
        fill="var(--color-primary-blue)"
        opacity="0.92"
      />
    </svg>
  );
}
