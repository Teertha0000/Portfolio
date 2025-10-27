import { ShadowOverlay } from './ShadowOverlay';

interface BackgroundEffectProps {
  variant?: 'hero' | 'subtle' | 'vibrant';
}

export function BackgroundEffect({ variant = 'subtle' }: BackgroundEffectProps) {
  const configs = {
    hero: {
      color: 'rgba(100, 100, 255, 0.3)',
      animation: { scale: 40, speed: 20 },
      noise: { opacity: 0.3, scale: 1 }
    },
    subtle: {
      color: 'rgba(128, 128, 128, 0.2)',
      animation: { scale: 30, speed: 15 },
      noise: { opacity: 0.2, scale: 0.8 }
    },
    vibrant: {
      color: 'rgba(150, 100, 255, 0.4)',
      animation: { scale: 60, speed: 30 },
      noise: { opacity: 0.4, scale: 1.2 }
    }
  };

  const config = configs[variant];

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <ShadowOverlay
        {...config}
        sizing="fill"
        showText={false}
      />
    </div>
  );
}
