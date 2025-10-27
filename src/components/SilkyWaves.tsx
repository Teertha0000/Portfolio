import React from 'react';

interface SilkyWavesProps {
  className?: string;
}

export function SilkyWaves({ className = '' }: SilkyWavesProps) {
  return (
    <div 
      className={`absolute inset-0 ${className}`}
      style={{
        background: `
          radial-gradient(ellipse 80% 50% at 20% 30%, rgba(80, 80, 80, 0.25) 0%, transparent 50%),
          radial-gradient(ellipse 60% 50% at 80% 70%, rgba(100, 100, 100, 0.2) 0%, transparent 50%),
          radial-gradient(ellipse 100% 80% at 40% 50%, rgba(60, 60, 60, 0.15) 0%, transparent 50%),
          radial-gradient(ellipse 70% 60% at 60% 20%, rgba(90, 90, 90, 0.18) 0%, transparent 50%),
          linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0f0f0f 100%)
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(40px) contrast(1.2)',
        opacity: 0.9
      }}
    >
      {/* Noise texture overlay for grain effect */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          mixBlendMode: 'overlay'
        }}
      />
    </div>
  );
}
