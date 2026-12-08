import React from 'react';

interface MonthCuteIconProps {
  monthCode: string;
}

export const MonthCuteIcon: React.FC<MonthCuteIconProps> = ({ monthCode }) => {
  switch (monthCode) {
    case '01': // Januari — Sparkling Star Jar
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          <rect x="26" y="10" width="28" height="8" rx="3" fill="var(--accent-primary)" />
          <rect x="20" y="18" width="40" height="46" rx="12" fill="var(--bg-primary)" stroke="var(--accent-primary)" strokeWidth="2.3" />
          <path d="M40 27 L42.5 34 L49.5 36.5 L42.5 39 L40 46 L37.5 39 L30.5 36.5 L37.5 34 Z" fill="var(--accent-primary)" />
          <circle cx="30" cy="51" r="2.8" fill="var(--accent-secondary)" />
          <circle cx="50" cy="49" r="3.2" fill="var(--accent-secondary)" />
        </svg>
      );
    case '02': // Februari — Winged Love Letter
      return (
        <svg width="78" height="68" viewBox="0 0 84 74" fill="none" aria-hidden="true">
          <path d="M18 35 C8 28 6 20 14 20 C19 20 22 25 22 30 Z" fill="var(--accent-secondary)" />
          <path d="M66 35 C76 28 78 20 70 20 C65 20 62 25 62 30 Z" fill="var(--accent-secondary)" />
          <rect x="20" y="22" width="44" height="32" rx="7" fill="var(--bg-primary)" stroke="var(--accent-primary)" strokeWidth="2.3" />
          <path d="M21 24 L42 40 L63 24" stroke="var(--accent-primary)" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M42 48 C42 48 36 43.5 36 39.8 C36 37.8 37.5 36.5 39.3 36.5 C40.6 36.5 41.5 37.3 42 38.2 C42.5 37.3 43.4 36.5 44.7 36.5 C46.5 36.5 48 37.8 48 39.8 C48 43.5 42 48 42 48 Z" fill="var(--accent-primary)" />
        </svg>
      );
    case '03': // Maret — Blooming Tulip
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          <path d="M40 38 V64" stroke="var(--status-unlocked)" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="31" cy="54" rx="9" ry="4.5" transform="rotate(-25 31 54)" fill="var(--status-unlocked)" />
          <ellipse cx="49" cy="52" rx="9" ry="4.5" transform="rotate(25 49 52)" fill="var(--status-unlocked)" />
          <path d="M25 26 C25 14 33 14 40 24 C47 14 55 14 55 26 C55 37 48 42 40 42 C32 42 25 37 25 26 Z" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="2.2" />
          <path d="M34 22 C37 12 43 12 46 22" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case '04': // April — Cute Cloud & Pastel Umbrella
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          <path d="M18 36 C18 22 28 14 40 14 C52 14 62 22 62 36 Z" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="2.3" />
          <path d="M40 14 V54 C40 59 46 60 48 56" stroke="var(--accent-primary)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="26" cy="48" r="2.3" fill="var(--accent-primary)" opacity="0.65" />
          <circle cx="54" cy="46" r="2.3" fill="var(--accent-primary)" opacity="0.65" />
          <circle cx="31" cy="56" r="2" fill="var(--accent-secondary)" />
        </svg>
      );
    case '05': // Mei — Cute Daisy Blossom
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="40"
              cy="22"
              rx="8"
              ry="13"
              fill="var(--bg-primary)"
              stroke="var(--accent-primary)"
              strokeWidth="2"
              transform={`rotate(${deg} 40 37)`}
            />
          ))}
          <circle cx="40" cy="37" r="10.5" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="2.2" />
          <circle cx="37" cy="36" r="1.4" fill="var(--text-primary)" />
          <circle cx="43" cy="36" r="1.4" fill="var(--text-primary)" />
          <path d="M37.5 39.5 Q40 42 42.5 39.5" stroke="var(--text-primary)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case '06': // Juni — Smiling Sun
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="40"
              y1="10"
              x2="40"
              y2="16"
              stroke="var(--accent-primary)"
              strokeWidth="2.6"
              strokeLinecap="round"
              transform={`rotate(${deg} 40 37)`}
            />
          ))}
          <circle cx="40" cy="37" r="16" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="2.3" />
          <circle cx="35" cy="35" r="1.6" fill="var(--text-primary)" />
          <circle cx="45" cy="35" r="1.6" fill="var(--text-primary)" />
          <path d="M36 40 Q40 43.5 44 40" stroke="var(--text-primary)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case '07': // Juli — Seashell Keepsake
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          <path
            d="M16 44 C14 25 26 16 40 16 C54 16 66 25 64 44 L52 56 H28 Z"
            fill="var(--accent-secondary)"
            stroke="var(--accent-primary)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M40 17 V55 M28 22 L34 55 M52 22 L46 55" stroke="var(--accent-primary)" strokeWidth="1.7" opacity="0.7" />
          <rect x="30" y="54" width="20" height="6" rx="3" fill="var(--accent-primary)" />
        </svg>
      );
    case '08': // Agustus — Hot Air Balloon
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          <circle cx="40" cy="29" r="18" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="2.3" />
          <path d="M40 11 C31 18 31 40 40 47 M40 11 C49 18 49 40 40 47" stroke="var(--accent-primary)" strokeWidth="1.6" />
          <line x1="33" y1="46" x2="35" y2="54" stroke="var(--accent-primary)" strokeWidth="1.8" />
          <line x1="47" y1="46" x2="45" y2="54" stroke="var(--accent-primary)" strokeWidth="1.8" />
          <rect x="33" y="54" width="14" height="9" rx="2.5" fill="var(--accent-primary)" />
        </svg>
      );
    case '09': // September — Cozy Mug with Heart Steam
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          <path d="M35 21 Q32 14 38 10 M46 21 Q43 14 49 10" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" />
          <rect x="21" y="26" width="34" height="30" rx="8" fill="var(--bg-primary)" stroke="var(--accent-primary)" strokeWidth="2.3" />
          <path d="M55 33 C63 33 63 47 55 47" stroke="var(--accent-primary)" strokeWidth="2.3" fill="none" />
          <path d="M38 46 C38 46 32 42 32 38.5 C32 36.8 33.4 35.5 35 35.5 C36.3 35.5 37.3 36.3 38 37.2 C38.7 36.3 39.7 35.5 41 35.5 C42.6 35.5 44 36.8 44 38.5 C44 42 38 46 38 46 Z" fill="var(--accent-primary)" />
        </svg>
      );
    case '10': // Oktober — Cozy Leaf & Acorn
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          <path d="M40 12 C56 20 60 38 40 54 C20 38 24 20 40 12 Z" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="2.3" />
          <path d="M40 18 V62 M40 32 L49 26 M40 40 L31 34" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case '11': // November — Crescent Moon & Star
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          <path
            d="M46 16 C32 19 23 30 24 43 C25 55 35 62 47 61 C36 59 31 48 32 37 C33 27 39 20 46 16 Z"
            fill="var(--accent-secondary)"
            stroke="var(--accent-primary)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M54 22 L56 27 L61 29 L56 31 L54 36 L52 31 L47 29 L52 27 Z" fill="var(--accent-primary)" />
          <circle cx="57" cy="46" r="2.4" fill="var(--accent-primary)" />
        </svg>
      );
    case '12': // Desember — Cute Gift Box with Ribbon
      return (
        <svg width="74" height="68" viewBox="0 0 80 74" fill="none" aria-hidden="true">
          <path d="M40 22 C33 12 24 14 28 22 C31 22 36 22 40 22 Z" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="2" />
          <path d="M40 22 C47 12 56 14 52 22 C49 22 44 22 40 22 Z" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="2" />
          <rect x="18" y="23" width="44" height="10" rx="4" fill="var(--accent-secondary)" stroke="var(--accent-primary)" strokeWidth="2.2" />
          <rect x="21" y="33" width="38" height="27" rx="5" fill="var(--bg-primary)" stroke="var(--accent-primary)" strokeWidth="2.2" />
          <rect x="36.5" y="23" width="7" height="37" fill="var(--accent-primary)" />
        </svg>
      );
    default: // Semua Bulan — Bouquet of Hearts & Sparkles
      return (
        <svg width="78" height="68" viewBox="0 0 84 74" fill="none" aria-hidden="true">
          <circle cx="42" cy="36" r="22" fill="var(--accent-secondary)" opacity="0.32" />
          <path
            d="M42 54 C42 54 22 42 22 29 C22 22 27 17 34 17 C38 17 40.5 19.5 42 22 C43.5 19.5 46 17 50 17 C57 17 62 22 62 29 C62 42 42 54 42 54 Z"
            fill="var(--accent-primary)"
          />
          <path d="M18 18 L20 22 L24 24 L20 26 L18 30 L16 26 L12 24 L16 22 Z" fill="var(--accent-primary)" />
          <circle cx="67" cy="20" r="3" fill="var(--accent-secondary)" />
        </svg>
      );
  }
};
