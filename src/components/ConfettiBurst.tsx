import {useMemo} from 'react';

interface ConfettiBurstProps {
  triggerKey: number;
  intensity?: 'normal' | 'high';
}

const COLORS = ['#fbbf24', '#38bdf8', '#f472b6', '#34d399', '#a78bfa', '#fb923c', '#facc15'];

export function ConfettiBurst({triggerKey, intensity = 'normal'}: ConfettiBurstProps) {
  const pieces = useMemo(() => {
    if (triggerKey <= 0) return [];
    const count = intensity === 'high' ? 32 : 20;
    return Array.from({length: count}, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = (intensity === 'high' ? 120 : 85) + Math.random() * (intensity === 'high' ? 130 : 80);
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - (25 + Math.random() * 45);
      const rot = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 320);
      const color = COLORS[i % COLORS.length];
      const size = 8 + Math.round(Math.random() * 6);
      const isCircle = i % 3 === 0;
      const delayMs = Math.round(Math.random() * 90);
      return {id: `${triggerKey}-${i}`, tx, ty, rot, color, size, isCircle, delayMs};
    });
  }, [triggerKey, intensity]);

  if (triggerKey <= 0 || pieces.length === 0) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
      aria-hidden="true"
    >
      <div className="relative h-full w-full">
        {pieces.map((p) => (
          <span
            key={p.id}
            className="animate-confetti-piece absolute left-1/2 top-1/2 block shadow-sm"
            style={
              {
                width: `${p.size}px`,
                height: `${p.isCircle ? p.size : Math.round(p.size * 0.6)}px`,
                backgroundColor: p.color,
                borderRadius: p.isCircle ? '9999px' : '3px',
                animationDelay: `${p.delayMs}ms`,
                '--tx': `${p.tx.toFixed(1)}px`,
                '--ty': `${p.ty.toFixed(1)}px`,
                '--rot': `${p.rot.toFixed(0)}deg`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
