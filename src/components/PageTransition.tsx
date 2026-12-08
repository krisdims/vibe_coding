import React from 'react';

interface PageTransitionProps {
  active: boolean;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ active }) => {
  if (!active) return null;

  return (
    <div className="layer-transition" aria-hidden="true">
      <div
        className="transition-curtain"
        style={{
          position: 'absolute',
          inset: '-10% 0',
          background:
            'linear-gradient(180deg, var(--accent-secondary) 0%, var(--bg-primary) 50%, var(--accent-secondary) 100%)',
          animation: 'curtainWave 650ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Subtle floating wave crest & stars */}
        <svg
          width="100%"
          height="120"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{ position: 'absolute', top: -60, left: 0 }}
        >
          <path
            d="M0,120 C300,20 900,20 1200,120 Z"
            fill="var(--accent-secondary)"
          />
        </svg>
        <div
          style={{
            display: 'flex',
            gap: 14,
            opacity: 0.7,
            color: 'var(--accent-primary)',
            fontSize: 22,
          }}
        >
          <span>✦</span>
          <span>✿</span>
          <span>✦</span>
        </div>
      </div>
    </div>
  );
};
