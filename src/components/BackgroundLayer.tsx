import React from 'react';
import { ThemeConfig } from '../types';

interface BackgroundLayerProps {
  theme: ThemeConfig;
}

const PARTICLES = [
  { left: '8%', top: '14%', size: 12, delay: '0s', duration: '11s' },
  { left: '22%', top: '72%', size: 16, delay: '1.2s', duration: '14s' },
  { left: '36%', top: '26%', size: 9, delay: '2.5s', duration: '12s' },
  { left: '54%', top: '80%', size: 14, delay: '0.6s', duration: '15s' },
  { left: '68%', top: '18%', size: 18, delay: '3.1s', duration: '13s' },
  { left: '82%', top: '58%', size: 11, delay: '1.8s', duration: '10s' },
  { left: '91%', top: '28%', size: 15, delay: '4.0s', duration: '16s' },
  { left: '14%', top: '44%', size: 10, delay: '2.2s', duration: '12.5s' },
  { left: '75%', top: '84%', size: 13, delay: '0.9s', duration: '13.5s' },
];

export const BackgroundLayer: React.FC<BackgroundLayerProps> = ({ theme }) => {
  const { motif, isDark } = theme;
  const isStarry = motif === 'moonlight' || motif === 'stargaze' || motif === 'velvet';
  const isPetal = motif === 'sakura' || motif === 'washi-sakura' || motif === 'chamomile';
  const isBubble = motif === 'bubbles' || motif === 'waves';
  const isBotanical = motif === 'botanical' || motif === 'fern';
  const isGingham = motif === 'gingham';
  const isPostcard = motif === 'postcard' || motif === 'sunset';

  return (
    <div className="layer-bg" aria-hidden="true">
      {/* Soft ambient gradient glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isDark
            ? `radial-gradient(circle at 18% 18%, color-mix(in srgb, var(--accent-secondary) 22%, transparent) 0%, transparent 48%),
               radial-gradient(circle at 82% 80%, color-mix(in srgb, var(--accent-primary) 18%, transparent) 0%, transparent 52%)`
            : `radial-gradient(circle at 15% 15%, color-mix(in srgb, var(--accent-secondary) 32%, transparent) 0%, transparent 50%),
               radial-gradient(circle at 85% 82%, color-mix(in srgb, var(--accent-primary) 16%, transparent) 0%, transparent 55%)`,
          transition: 'background 500ms ease',
        }}
      />

      {/* Subtle theme-specific canvas texture */}
      {isGingham && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.06,
            backgroundImage: `linear-gradient(90deg, var(--accent-primary) 1px, transparent 1px),
              linear-gradient(var(--accent-primary) 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />
      )}

      {motif === 'washi-sakura' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.045,
            backgroundImage: `radial-gradient(circle at 100% 150%, var(--accent-primary) 24%, transparent 25%),
              radial-gradient(circle at 0% 150%, var(--accent-primary) 24%, transparent 25%)`,
            backgroundSize: '42px 24px',
          }}
        />
      )}

      {/* Corner botanical or celestial SVG accents */}
      {isBotanical && (
        <svg
          style={{ position: 'absolute', top: -10, left: -10, width: 170, height: 170, opacity: 0.16 }}
          viewBox="0 0 120 120"
          fill="none"
        >
          <path d="M12 108 C30 70, 56 42, 102 18" stroke="var(--accent-primary)" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="42" cy="70" rx="14" ry="6" transform="rotate(-35 42 70)" fill="var(--accent-primary)" />
          <ellipse cx="64" cy="48" rx="13" ry="5.5" transform="rotate(-35 64 48)" fill="var(--accent-primary)" />
          <ellipse cx="86" cy="29" rx="11" ry="4.5" transform="rotate(-35 86 29)" fill="var(--accent-primary)" />
          <ellipse cx="52" cy="84" rx="13" ry="5.5" transform="rotate(15 52 84)" fill="var(--accent-secondary)" />
          <ellipse cx="74" cy="62" rx="12" ry="5" transform="rotate(15 74 62)" fill="var(--accent-secondary)" />
        </svg>
      )}

      {(motif === 'moonlight' || motif === 'stargaze') && (
        <svg
          style={{ position: 'absolute', top: 38, right: 36, width: 96, height: 96, opacity: isDark ? 0.35 : 0.25 }}
          viewBox="0 0 80 80"
          fill="none"
        >
          <path
            d="M48 16C34 19 24 31 24 46C24 58 31 68 42 72C26 73 12 60 12 43C12 26 26 12 43 12C45 12 47 14 48 16Z"
            fill="var(--accent-primary)"
          />
          <circle cx="58" cy="24" r="2.2" fill="var(--accent-primary)" />
          <circle cx="65" cy="38" r="1.5" fill="var(--accent-secondary)" />
        </svg>
      )}

      {(motif === 'waves' || motif === 'moonlight') && (
        <svg
          style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 110, opacity: 0.2 }}
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,64 C240,108 420,22 660,64 C900,106 1050,32 1200,64 L1200,120 L0,120 Z"
            fill="var(--accent-secondary)"
          />
          <path
            d="M0,84 C260,44 520,118 820,82 C1000,60 1120,92 1200,82 L1200,120 L0,120 Z"
            fill="var(--accent-primary)"
            opacity="0.35"
          />
        </svg>
      )}

      {isPostcard && (
        <svg
          style={{ position: 'absolute', bottom: 26, left: 22, width: 110, height: 110, opacity: 0.14 }}
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle cx="50" cy="50" r="38" stroke="var(--accent-primary)" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="50" cy="50" r="26" stroke="var(--accent-primary)" strokeWidth="1" />
          <path d="M10 46 H90 M10 54 H90" stroke="var(--accent-primary)" strokeWidth="1.2" />
        </svg>
      )}

      {motif === 'paperplane' && (
        <svg
          className="bg-particle"
          style={{
            position: 'absolute',
            top: '18%',
            left: '14%',
            width: 80,
            height: 80,
            opacity: 0.26,
            animation: 'floatSlow 9s ease-in-out infinite',
          }}
          viewBox="0 0 64 64"
          fill="none"
        >
          <path d="M10 34 L54 14 L38 50 L28 38 Z" fill="var(--accent-primary)" opacity="0.55" />
          <path d="M28 38 L54 14" stroke="var(--surface-card)" strokeWidth="1.5" />
        </svg>
      )}

      {/* Ambient floating particles */}
      {PARTICLES.map((p, idx) => {
        if (isStarry) {
          return (
            <svg
              key={idx}
              className="bg-particle"
              viewBox="0 0 24 24"
              style={{
                position: 'absolute',
                left: p.left,
                top: p.top,
                width: p.size + 4,
                height: p.size + 4,
                animation: `twinkle ${p.duration} ease-in-out ${p.delay} infinite`,
              }}
            >
              <path
                d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z"
                fill="var(--particle-color)"
              />
            </svg>
          );
        }

        if (isPetal) {
          return (
            <div
              key={idx}
              className="bg-particle"
              style={{
                position: 'absolute',
                left: p.left,
                top: '-8%',
                width: p.size,
                height: p.size * 0.72,
                borderRadius: '70% 30% 70% 30%',
                background: 'var(--particle-color)',
                animation: `driftDiagonal ${p.duration} linear ${p.delay} infinite`,
              }}
            />
          );
        }

        if (isBubble) {
          return (
            <div
              key={idx}
              className="bg-particle"
              style={{
                position: 'absolute',
                left: p.left,
                bottom: '-10%',
                width: p.size + 6,
                height: p.size + 6,
                borderRadius: '50%',
                border: '1.5px solid var(--particle-color)',
                background: 'color-mix(in srgb, var(--particle-color) 45%, transparent)',
                animation: `bubbleRise ${p.duration} ease-in-out ${p.delay} infinite`,
              }}
            />
          );
        }

        // Default warm bokeh / fireflies / champagne shimmer
        return (
          <div
            key={idx}
            className="bg-particle"
            style={{
              position: 'absolute',
              left: p.left,
              top: p.top,
              width: p.size + 8,
              height: p.size + 8,
              borderRadius: '50%',
              background: 'var(--particle-color)',
              filter: 'blur(1px)',
              animation: `floatSlow ${p.duration} ease-in-out ${p.delay} infinite`,
            }}
          />
        );
      })}
    </div>
  );
};
