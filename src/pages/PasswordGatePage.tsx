import React, { useState } from 'react';
import { Eye, EyeOff, HelpCircle, KeyRound, Sparkles } from 'lucide-react';
import { GIFT_CONFIG } from '../data/config';
import { sha256Hex } from '../utils/crypto';

interface PasswordGatePageProps {
  onUnlockSuccess: () => void;
  onWrongPassword: () => void;
  onRequestHint: () => void;
}

export const PasswordGatePage: React.FC<PasswordGatePageProps> = ({
  onUnlockSuccess,
  onWrongPassword,
  onRequestHint,
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isErrorShake, setIsErrorShake] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim() || isChecking || isUnlocking) return;

    setIsChecking(true);
    try {
      const hashed = await sha256Hex(password);
      if (hashed === GIFT_CONFIG.passwordHash) {
        setIsUnlocking(true);
        window.setTimeout(() => {
          onUnlockSuccess();
        }, 720);
      } else {
        setIsErrorShake(true);
        onWrongPassword();
        window.setTimeout(() => setIsErrorShake(false), 450);
      }
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <section
      className="layer-page page-enter"
      aria-label="Gerbang pembuka password"
      style={{ justifyContent: 'center' }}
    >
      <div
        className="keepsake-card"
        style={{
          width: '100%',
          maxWidth: 400,
          padding: '28px 24px 24px',
          textAlign: 'center',
        }}
      >
        <div className="washi-tape" />

        {/* Animated Padlock Illustration */}
        <div
          style={{
            position: 'relative',
            width: 84,
            height: 84,
            margin: '0 auto 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="76" height="76" viewBox="0 0 80 80" fill="none" aria-hidden="true">
            <circle cx="40" cy="44" r="32" fill="var(--accent-secondary)" opacity="0.28" />
            <path
              d="M27 36 V26 C27 18.8 32.8 13 40 13 C47.2 13 53 18.8 53 26 V36"
              stroke="var(--accent-primary)"
              strokeWidth="5"
              strokeLinecap="round"
              style={{
                transformOrigin: '27px 36px',
                transform: isUnlocking ? 'translateY(-6px) rotate(-15deg)' : 'translateY(0) rotate(0deg)',
                transition: 'transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            />
            <rect
              x="21"
              y="34"
              width="38"
              height="30"
              rx="9"
              fill={isUnlocking ? 'var(--status-unlocked)' : 'var(--accent-primary)'}
              style={{ transition: 'fill 320ms ease' }}
            />
            <circle cx="40" cy="47" r="3.6" fill="var(--surface-card)" />
            <path d="M38.6 49 L41.4 49 L42 56 L38 56 Z" fill="var(--surface-card)" />
          </svg>

          {isUnlocking && (
            <Sparkles
              size={22}
              style={{
                position: 'absolute',
                top: 2,
                right: 4,
                color: 'var(--status-unlocked)',
              }}
            />
          )}
        </div>

        <div className="stamp-badge" style={{ marginBottom: 10 }}>
          <KeyRound size={12} />
          <span>KOTAK KENANGAN TERKUNCI</span>
        </div>

        <h1 className="font-display" style={{ fontSize: 25, marginBottom: 6 }}>
          {GIFT_CONFIG.projectName}
        </h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 18 }}>
          Masukkan kode rahasia untuk membuka ruang waktu &amp; surat khusus untukmu.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            className={isErrorShake ? 'animate-shake' : ''}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ketik kode rahasia..."
              aria-label="Kode rahasia pembuka"
              autoFocus
              style={{
                width: '100%',
                padding: '12px 44px 12px 16px',
                borderRadius: 16,
                background: 'var(--bg-primary)',
                border: `1.5px solid ${
                  isErrorShake
                    ? 'var(--status-locked)'
                    : isUnlocking
                    ? 'var(--status-unlocked)'
                    : 'var(--accent-secondary)'
                }`,
                fontSize: 15,
                outline: 'none',
                transition: 'border-color 200ms ease',
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Sembunyikan kode' : 'Tampilkan kode'}
              style={{
                position: 'absolute',
                right: 12,
                color: 'var(--text-secondary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 4,
              }}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          <button type="submit" className="btn-primary" disabled={isChecking || isUnlocking} style={{ width: '100%' }}>
            {isUnlocking ? 'Membuka Gembok...' : 'Buka Kunci'}
          </button>
        </form>

        <button
          type="button"
          onClick={onRequestHint}
          style={{
            marginTop: 14,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            fontSize: 12.5,
            fontWeight: 600,
            color: 'var(--text-secondary)',
          }}
        >
          <HelpCircle size={14} style={{ color: 'var(--accent-primary)' }} />
          <span>Butuh petunjuk?</span>
        </button>
      </div>
    </section>
  );
};
