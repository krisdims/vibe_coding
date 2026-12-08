import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { GIFT_CONFIG } from '../data/config';
import { formatFullIndonesianDate } from '../utils/time';

interface IntroPageProps {
  onStartJourney: () => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({ onStartJourney }) => {
  return (
    <section className="layer-page page-enter" aria-label="Halaman sambutan">
      <div
        className="keepsake-card"
        style={{
          width: '100%',
          maxWidth: 520,
          padding: '28px 24px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div className="washi-tape" />

        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: '50%',
            background: 'color-mix(in srgb, var(--accent-secondary) 32%, var(--bg-primary))',
            border: '1.5px dashed var(--accent-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="38" height="38" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect
              x="7"
              y="13"
              width="34"
              height="24"
              rx="4"
              fill="var(--surface-card)"
              stroke="var(--accent-primary)"
              strokeWidth="2.2"
            />
            <path d="M8 15 L24 27 L40 15" stroke="var(--accent-primary)" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="24" cy="26" r="4.5" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="stamp-badge">
          <Sparkles size={12} />
          <span>SEJAK {formatFullIndonesianDate(GIFT_CONFIG.startDate).toUpperCase()}</span>
        </div>

        <h1 className="font-display" style={{ fontSize: 'clamp(25px, 4.4vw, 35px)', maxWidth: 440 }}>
          {GIFT_CONFIG.introTitlePrefix} {GIFT_CONFIG.recipientName}, ruang kecil penuh waktu &amp; kenangan
        </h1>

        <p style={{ fontSize: 14, color: 'var(--text-secondary)', maxWidth: 420, lineHeight: 1.55 }}>
          {GIFT_CONFIG.introSubtitle}
        </p>

        <blockquote
          className="font-handwriting"
          style={{
            fontSize: 'clamp(19px, 3vw, 22px)',
            color: 'var(--text-primary)',
            background: 'color-mix(in srgb, var(--bg-primary) 72%, var(--surface-card))',
            border: '1px solid color-mix(in srgb, var(--accent-secondary) 60%, transparent)',
            borderRadius: 16,
            padding: '12px 16px',
            maxWidth: 440,
          }}
        >
          {GIFT_CONFIG.introQuote}
        </blockquote>

        <button type="button" className="btn-primary" onClick={onStartJourney} style={{ marginTop: 4 }}>
          <span>Mulai Perjalanan</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};
