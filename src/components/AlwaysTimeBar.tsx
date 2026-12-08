import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Clock, Sparkles, X } from 'lucide-react';
import { GIFT_CONFIG } from '../data/config';
import { MILESTONES } from '../data/memories';
import { MilestoneItem } from '../types';
import {
  calculateCalendarDuration,
  formatFullIndonesianDate,
  formatIndonesianDate,
  getNextRecurringCelebration,
} from '../utils/time';

export const AlwaysTimeBar: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [isOpen, setIsOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<string>('Semua');
  const [celebrationIdx, setCelebrationIdx] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState<MilestoneItem | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const duration = useMemo(
    () => calculateCalendarDuration(GIFT_CONFIG.startDate, now),
    [now]
  );

  const activeCelebration = GIFT_CONFIG.celebrations[celebrationIdx] ?? GIFT_CONFIG.celebrations[0];
  const recurring = useMemo(
    () =>
      getNextRecurringCelebration(
        activeCelebration.month,
        activeCelebration.day,
        activeCelebration.originYear,
        now
      ),
    [activeCelebration, now]
  );

  const years = useMemo(() => {
    const unique = Array.from(new Set(MILESTONES.map((m) => m.date.slice(0, 4))));
    return ['Semua', ...unique];
  }, []);

  const filteredMilestones = useMemo(() => {
    const sorted = [...MILESTONES].sort((a, b) => a.date.localeCompare(b.date));
    if (selectedYear === 'Semua') return sorted;
    return sorted.filter((m) => m.date.startsWith(selectedYear));
  }, [selectedYear]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <>
      <div className="hud-time-bar">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="hud-pill"
          title="Lihat detail waktu kebersamaan & milestone"
          aria-label="Waktu kebersamaan live, ketuk untuk detail"
          style={{
            maxWidth: '100%',
            padding: '6px 11px',
            gap: 7,
          }}
        >
          <Clock size={14} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
          <div
            className="tabular-nums"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 11.5,
              fontWeight: 700,
              color: 'var(--text-primary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            <span>{duration.years}th</span>
            <span style={{ opacity: 0.45 }}>•</span>
            <span>{duration.months}bl</span>
            <span style={{ opacity: 0.45 }}>•</span>
            <span>{duration.days}hr</span>
            <span style={{ opacity: 0.45 }}>•</span>
            <span style={{ color: 'var(--accent-primary)' }}>
              {pad(duration.hours)}:{pad(duration.minutes)}:{pad(duration.seconds)}
            </span>
          </div>
        </button>
      </div>

      {/* Expanded Time & Milestone Detail Modal */}
      {isOpen && (
        <div
          className="layer-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Detail waktu kebersamaan"
          onClick={() => {
            setActiveMilestone(null);
            setIsOpen(false);
          }}
        >
          <div
            className="keepsake-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 500,
              maxHeight: '84dvh',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
              <div>
                <h2 className="font-display" style={{ fontSize: 21 }}>
                  Waktu yang Telah Kita Lewati
                </h2>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                  Sejak {formatFullIndonesianDate(GIFT_CONFIG.startDate)} • {duration.totalDays.toLocaleString('id-ID')} hari total
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup detail waktu"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'color-mix(in srgb, var(--accent-secondary) 30%, transparent)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <X size={15} />
              </button>
            </div>

            {/* 6 Time Units */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {[
                { label: 'Tahun', value: duration.years },
                { label: 'Bulan', value: duration.months },
                { label: 'Hari', value: duration.days },
                { label: 'Jam', value: duration.hours },
                { label: 'Menit', value: duration.minutes },
                { label: 'Detik', value: duration.seconds },
              ].map((u) => (
                <div
                  key={u.label}
                  style={{
                    background: 'var(--bg-primary)',
                    border: '1px solid color-mix(in srgb, var(--accent-secondary) 55%, transparent)',
                    borderRadius: 14,
                    padding: '8px 6px',
                    textAlign: 'center',
                  }}
                >
                  <div className="font-display tabular-nums" style={{ fontSize: 24, color: 'var(--accent-primary)' }}>
                    {pad(u.value)}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>{u.label}</div>
                </div>
              ))}
            </div>

            {/* Recurring Celebration */}
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 14,
                background: 'var(--bg-primary)',
                border: '1px solid color-mix(in srgb, var(--accent-secondary) 60%, transparent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 18 }}>{activeCelebration.emoji}</span>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700 }}>{activeCelebration.label}</span>
                    {GIFT_CONFIG.celebrations.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setCelebrationIdx((i) => (i + 1) % GIFT_CONFIG.celebrations.length)}
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          padding: '2px 7px',
                          borderRadius: 999,
                          background: 'color-mix(in srgb, var(--accent-secondary) 45%, transparent)',
                        }}
                      >
                        Ganti
                      </button>
                    )}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                    {recurring.isToday
                      ? `Hari ini ke-${recurring.occurrenceNumber}!`
                      : `Menuju ${formatIndonesianDate(recurring.targetDate)}`}
                  </div>
                </div>
              </div>

              <span className="stamp-badge tabular-nums">
                <Sparkles size={11} />
                {recurring.isToday
                  ? 'Hari Ini!'
                  : `${recurring.days} hr ${pad(recurring.hours)}j ${pad(recurring.minutes)}m`}
              </span>
            </div>

            {/* Milestones */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 12.5, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Calendar size={13} style={{ color: 'var(--accent-primary)' }} />
                  Jejak Momen
                </span>
                <div style={{ display: 'flex', gap: 4 }}>
                  {years.map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setSelectedYear(yr)}
                      style={{
                        fontSize: 10.5,
                        fontWeight: 600,
                        padding: '3px 8px',
                        borderRadius: 999,
                        background:
                          selectedYear === yr
                            ? 'var(--accent-primary)'
                            : 'color-mix(in srgb, var(--accent-secondary) 28%, transparent)',
                        color: selectedYear === yr ? 'var(--surface-card)' : 'var(--text-secondary)',
                      }}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-strip">
                {filteredMilestones.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMilestone(m)}
                    style={{
                      flex: '0 0 auto',
                      width: 170,
                      scrollSnapAlign: 'start',
                      textAlign: 'left',
                      padding: '9px 11px',
                      borderRadius: 14,
                      background: 'var(--bg-primary)',
                      border: '1px solid color-mix(in srgb, var(--accent-secondary) 60%, transparent)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 3,
                    }}
                  >
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--accent-primary)' }}>
                      {formatIndonesianDate(m.date)}
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {m.title}
                    </span>
                    <span style={{ fontSize: 10.5, color: 'var(--text-secondary)' }}>{m.category}</span>
                  </button>
                ))}
              </div>

              {activeMilestone && (
                <div
                  style={{
                    marginTop: 8,
                    padding: '10px 12px',
                    borderRadius: 14,
                    background: 'color-mix(in srgb, var(--accent-secondary) 20%, var(--bg-primary))',
                    border: '1px dashed var(--accent-primary)',
                  }}
                >
                  <div style={{ fontSize: 12.5, fontWeight: 700 }}>
                    {activeMilestone.title} ({formatIndonesianDate(activeMilestone.date)})
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4, lineHeight: 1.5 }}>
                    {activeMilestone.note}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
