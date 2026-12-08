'use client';

import React, { useRef, useState } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({
  children,
  className = '',
  ...rest
}: SpotlightCardProps) {
  const spotRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (ev: React.MouseEvent<HTMLDivElement>) => {
    const spot = spotRef.current;
    if (!spot) return;
    const rect = ev.currentTarget.getBoundingClientRect();
    const cx = Math.round(ev.clientX - rect.left);
    const cy = Math.round(ev.clientY - rect.top);
    const isDark = document.documentElement.classList.contains('dark');
    const glow = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(120, 113, 108, 0.14)';
    spot.style.background = `radial-gradient(360px circle at ${cx}px ${cy}px, ${glow}, transparent 78%)`;
    if (!hovered) setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  return (
    <div
      className={`border-border bg-card relative overflow-hidden rounded-2xl border ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      <div
        ref={spotRef}
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-in-out"
        style={{
          opacity: hovered ? 1 : 0,
          background: 'radial-gradient(circle at 0px 0px, rgba(120, 113, 108, 0.12), transparent 80%)',
        }}
      />
      {children}
    </div>
  );
}
