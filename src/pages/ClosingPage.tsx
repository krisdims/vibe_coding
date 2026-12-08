import React, { useState } from 'react';
import { Heart, Lock, RotateCcw } from 'lucide-react';
import { GIFT_CONFIG } from '../data/config';

interface ClosingPageProps {
  onSendLove: () => void;
  onReplayJourney: () => void;
  onLockBack: () => void;
}

interface FloatingParticle {
  id: number;
  left: number;
  symbol: string;
}

const SYMBOLS = ['💛', '🌸', '✨', '🤍', '💌'];

export const ClosingPage: React.FC<ClosingPageProps> = ({
  onSendLove,
  onReplayJourney,
  onLockBack,
}) => {
  const [hugCount, setHugCount] = useState(0);
  const [bursts, setBursts] = useState<FloatingParticle[]>([]);

  const handleLoveClick = () => {
    setHugCount((c) => c + 1);
    onSendLove();

    const nowId = Date.now();
    const newItems: FloatingParticle[] = Array.from({ length: 7 }, (_, i) => ({
      id: nowId + i,
      left: 20 + Math.random() * 60,
      symbol: SYMBOLS[(nowId + i) % SYMBOLS.length],
    }));

    setBursts((prev) => [...prev.slice(-14), ...newItems]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id < nowId));
    }, 1500);
  };

  return (
    <section
      className="layer-page page-enter"
      aria-label="Halaman penutup"
      style={{ justifyContent: 'center' }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 28,
        }}
      >
        {bursts.map((b) => (
          <span
            key={b.id}
            style={{
              position: 'absolute',
              left: `${b.left}%`,
              bottom: '26%',
              fontSize: 22,
              animation: 'heartFloatUp 1.35s ease-out forwards',
            }}
          >
            {b.symbol}
          </span>
        ))}
      </div>

      <div
        className="keepsake-card"
        style={{
          width: '100%',
          maxWidth: 500,
          padding: '28px 24px 24px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div className="washi-tape" />

        <span className="stamp-badge">CATATAN PENUTUP • SELAMANYA RELEVAN</span>

        <h2 className="font-display" style={{ fontSize: 'clamp(22px, 3.8vw, 30px)' }}>
          {GIFT_CONFIG.closingTitle}
        </h2>

        <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--text-secondary)', maxWidth: 430 }}>
          {GIFT_CONFIG.closingMessage}
        </p>

        <div className="font-handwriting" style={{ fontSize: 22, color: 'var(--accent-primary)' }}>
          — Dengan hangat, {GIFT_CONFIG.senderName}
        </div>

        <button type="button" className="btn-primary" onClick={handleLoveClick}>
          <Heart size={16} fill="currentColor" />
          <span>Kirim Peluk / Love {hugCount > 0 ? `(${hugCount})` : ''}</span>
        </button>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            marginTop: 4,
          }}
        >
          <button type="button" className="btn-soft" onClick={onReplayJourney}>
            <RotateCcw size={14} />
            <span>Ulangi Perjalanan</span>
          </button>
          <button type="button" className="btn-soft" onClick={onLockBack}>
            <Lock size={14} />
            <span>Kunci Kembali</span>
          </button>
        </div>
      </div>
    </section>
  );
};
