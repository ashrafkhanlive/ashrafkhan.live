import React from 'react';

interface RiseInProps {
  children: React.ReactNode;
  className?: string;
  delay?: string;
}

export function RiseIn({ children, className = '', delay = '0s' }: RiseInProps) {
  return (
    <div
      className={`rise-in ${className}`}
      style={
        {
          '--rise-y': '16px',
          '--rise-y-m': '8px',
          '--rise-duration': '0.4s',
          '--rise-duration-m': '0.25s',
          '--rise-delay': delay,
          '--rise-delay-m': delay,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
