import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { CharacterEventPayload, CharacterMood } from '../types';

interface CharacterPopupProps {
  event: CharacterEventPayload | null;
  onDismiss: () => void;
}

const BURST_PARTICLES = [
  { tx: '-110px', ty: '-78px', symbol: '✨', delay: '0ms' },
  { tx: '115px', ty: '-72px', symbol: '🌸', delay: '30ms' },
  { tx: '-128px', ty: '18px', symbol: '✦', delay: '50ms' },
  { tx: '126px', ty: '24px', symbol: '💛', delay: '20ms' },
  { tx: '-74px', ty: '-105px', symbol: '✦', delay: '40ms' },
  { tx: '72px', ty: '-102px', symbol: '✨', delay: '60ms' },
  { tx: '-88px', ty: '84px', symbol: '🌸', delay: '35ms' },
  { tx: '92px', ty: '82px', symbol: '✦', delay: '45ms' },
];

const MascotSvg: React.FC<{ mood: CharacterMood }> = ({ mood }) => {
  const isConfused = mood === 'confused';
  const isHappy = mood === 'happy' || mood === 'celebrate' || mood === 'love';

  return (
    <svg width="74" height="74" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      {/* Ears */}
      <circle cx="24" cy="24" r="10" fill="var(--surface-card)" stroke="var(--accent-primary)" strokeWidth="2.5" />
      <circle cx="56" cy="24" r="10" fill="var(--surface-card)" stroke="var(--accent-primary)" strokeWidth="2.5" />
      <circle cx="24" cy="24" r="5" fill="var(--accent-secondary)" />
      <circle cx="56" cy="24" r="5" fill="var(--accent-secondary)" />

      {/* Head / Body */}
      <ellipse cx="40" cy="46" rx="26" ry="23" fill="var(--surface-card)" stroke="var(--accent-primary)" strokeWidth="2.5" />

      {/* Cheeks */}
      <ellipse cx="25" cy="49" rx="4.5" ry="2.6" fill="var(--accent-secondary)" opacity="0.85" />
      <ellipse cx="55" cy="49" rx="4.5" ry="2.6" fill="var(--accent-secondary)" opacity="0.85" />

      {/* Eyes */}
      {isHappy ? (
        <>
          <path d="M27 42 Q30 37 33 42" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M47 42 Q50 37 53 42" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : isConfused ? (
        <>
          <circle cx="30" cy="42" r="2.6" fill="var(--text-primary)" />
          <path d="M47 43 Q50 39 53 43" stroke="var(--text-primary)" strokeWidth="2.2" strokeLinecap="round" />
          <text x="58" y="25" fontSize="13" fontWeight="700" fill="var(--accent-primary)">
            ?
          </text>
        </>
      ) : (
        <>
          <circle cx="30" cy="42" r="2.8" fill="var(--text-primary)" />
          <circle cx="50" cy="42" r="2.8" fill="var(--text-primary)" />
          <circle cx="31" cy="40.8" r="0.9" fill="#FFFFFF" />
          <circle cx="51" cy="40.8" r="0.9" fill="#FFFFFF" />
        </>
      )}

      {/* Mouth */}
      {isConfused ? (
        <path d="M36 51 Q40 49 44 51" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path
          d="M35 49 Q37.5 53 40 50 Q42.5 53 45 49"
          stroke="var(--text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Mood Accessory */}
      {(mood === 'celebrate' || mood === 'hint') && (
        <path
          d="M65 14 L67 19 L72 21 L67 23 L65 28 L63 23 L58 21 L63 19 Z"
          fill="var(--accent-primary)"
        />
      )}
      {mood === 'love' && (
        <path
          d="M64 20 C64 17 60 16 58.5 18.5 C57 16 53 17 53 20 C53 23.5 58.5 27 58.5 27 C58.5 27 64 23.5 64 20 Z"
          fill="var(--accent-primary)"
        />
      )}
      {mood === 'letter' && (
        <g transform="translate(53, 52)">
          <rect x="0" y="0" width="16" height="11" rx="2" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="1.5" />
          <path d="M1 1 L8 6 L15 1" stroke="var(--accent-primary)" strokeWidth="1.4" />
        </g>
      )}
      {mood === 'camera' && (
        <g transform="translate(52, 51)">
          <rect x="0" y="2" width="16" height="11" rx="2.5" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="1.5" />
          <circle cx="8" cy="7.5" r="2.8" fill="var(--surface-card)" stroke="var(--accent-primary)" strokeWidth="1.3" />
        </g>
      )}
      {mood === 'time' && (
        <g transform="translate(54, 51)">
          <circle cx="7" cy="7" r="6.5" fill="var(--surface-card)" stroke="var(--accent-primary)" strokeWidth="1.5" />
          <path d="M7 3.5 V7 L9.5 8.5" stroke="var(--accent-primary)" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

export const CharacterPopup: React.FC<CharacterPopupProps> = ({ event, onDismiss }) => {
  useEffect(() => {
    if (!event) return;
    const timer = window.setTimeout(() => {
      onDismiss();
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [event, onDismiss]);

  if (!event) return null;

  return (
    <div className="layer-character" role="status" aria-live="polite">
      <div
        className="character-slide"
        onClick={onDismiss}
        style={{
          position: 'relative',
          pointerEvents: 'auto',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          maxWidth: 310,
          animation: 'centerBurstIn 440ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        }}
      >
        {/* Radial Explosion Particles */}
        {BURST_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="bg-particle"
            style={
              {
                position: 'absolute',
                top: '45%',
                left: '50%',
                fontSize: 18,
                pointerEvents: 'none',
                '--tx': p.tx,
                '--ty': p.ty,
                animation: `burstSparkleOut 760ms cubic-bezier(0.16, 1, 0.3, 1) ${p.delay} forwards`,
              } as React.CSSProperties
            }
          >
            {p.symbol}
          </span>
        ))}

        {/* Mascot */}
        <div
          style={{
            filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.16))',
            zIndex: 2,
          }}
        >
          <MascotSvg mood={event.mood} />
        </div>

        {/* Centered Burst Caption Bubble */}
        <div
          style={{
            position: 'relative',
            padding: '12px 30px 12px 18px',
            borderRadius: 20,
            background: 'var(--surface-card)',
            color: 'var(--text-primary)',
            border: '2px solid var(--accent-primary)',
            boxShadow: '0 18px 36px -8px rgba(0,0,0,0.22)',
            fontSize: 13.5,
            lineHeight: 1.45,
            fontWeight: 600,
            textAlign: 'center',
            zIndex: 2,
          }}
        >
          <p>{event.caption}</p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismiss();
            }}
            aria-label="Tutup notifikasi"
            style={{
              position: 'absolute',
              top: 8,
              right: 8,
              width: 20,
              height: 20,
              borderRadius: '50%',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <X size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};
