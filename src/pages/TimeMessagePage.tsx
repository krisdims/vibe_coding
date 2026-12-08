import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Lock, LockOpen, MailPlus, Send, Trash2, Upload, X } from 'lucide-react';
import { getSeedTimeCapsules } from '../data/messages';
import {
  deleteRemoteCapsule,
  fetchRemoteCapsules,
  insertRemoteCapsule,
} from '../services/supabaseService';
import { TimeCapsuleMessage } from '../types';
import {
  formatFullIndonesianDate,
  formatIndonesianDate,
  getCountdownToIso,
  toLocalDateTimeInputValue,
} from '../utils/time';

interface TimeMessagePageProps {
  onLockedTap: () => void;
  onCapsuleCreated: () => void;
}

const STORAGE_KEY = 'ourmoments_time_capsules_v1';
const STICKER_OPTIONS = ['💌', '⏳', '🌸', '✨', '🌙', '🧸'];
const NOTE_TILTS = [-2.2, 1.8, -1.4, 2.1, -1.6, 1.5];

function loadCapsules(): TimeCapsuleMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as TimeCapsuleMessage[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // fallback to seed
  }
  return getSeedTimeCapsules();
}

export const TimeMessagePage: React.FC<TimeMessagePageProps> = ({
  onLockedTap,
  onCapsuleCreated,
}) => {
  const [tab, setTab] = useState<'list' | 'create'>('list');
  const [capsules, setCapsules] = useState<TimeCapsuleMessage[]>(() => loadCapsules());
  const [now, setNow] = useState<Date>(() => new Date());
  const [readingCapsule, setReadingCapsule] = useState<TimeCapsuleMessage | null>(null);
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Create form state
  const [senderName, setSenderName] = useState('Aku');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [sticker, setSticker] = useState('💌');
  const [unlockAt, setUnlockAt] = useState(() => {
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);
    nextYear.setHours(9, 0, 0, 0);
    return toLocalDateTimeInputValue(nextYear);
  });

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Sync with Supabase on mount (merges remote capsules if available)
  useEffect(() => {
    let active = true;
    fetchRemoteCapsules().then((remote) => {
      if (!active || !remote) return;
      if (remote.length > 0) {
        setCapsules(remote);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(capsules));
    } catch {
      // ignore storage quota errors
    }
  }, [capsules]);

  const sortedCapsules = useMemo(() => {
    return [...capsules].sort((a, b) => a.unlock_at.localeCompare(b.unlock_at));
  }, [capsules]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !unlockAt) return;

    const unlockDate = new Date(unlockAt);
    if (Number.isNaN(unlockDate.getTime())) return;

    const newCapsule: TimeCapsuleMessage = {
      id: `user-${Date.now()}`,
      sender_name: senderName.trim() || 'Aku',
      title: title.trim(),
      message_content: content.trim(),
      theme_color: 'accent-primary',
      sticker,
      created_at: new Date().toISOString(),
      unlock_at: unlockDate.toISOString(),
    };

    setCapsules((prev) => [newCapsule, ...prev]);
    void insertRemoteCapsule(newCapsule);
    setTitle('');
    setContent('');
    setTab('list');
    onCapsuleCreated();
  };

  const handleDeleteCapsule = (id: string) => {
    setCapsules((prev) => prev.filter((c) => c.id !== id));
    void deleteRemoteCapsule(id);
    setReadingCapsule(null);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(capsules, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ourmoments-kapsul-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedbackNotice('Cadangan kapsul berhasil diunduh!');
    window.setTimeout(() => setFeedbackNotice(null), 2600);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as TimeCapsuleMessage[];
        if (Array.isArray(parsed)) {
          setCapsules((prev) => {
            const existingIds = new Set(prev.map((p) => p.id));
            const merged = [...prev];
            for (const item of parsed) {
              if (item && item.id && item.message_content && !existingIds.has(item.id)) {
                merged.push(item);
              }
            }
            return merged;
          });
          setFeedbackNotice('Kapsul berhasil diimpor!');
          window.setTimeout(() => setFeedbackNotice(null), 2600);
        }
      } catch {
        setFeedbackNotice('Format file JSON tidak valid.');
        window.setTimeout(() => setFeedbackNotice(null), 2600);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <section
      className="layer-page page-enter"
      aria-label="Kapsul pesan waktu"
      style={{ gap: 10, justifyContent: 'flex-start', paddingTop: 68 }}
    >
      {/* Top Segmented Tab Switcher */}
      <div
        style={{
          display: 'inline-flex',
          padding: 4,
          borderRadius: 999,
          background: 'color-mix(in srgb, var(--surface-card) 86%, transparent)',
          border: '1px solid color-mix(in srgb, var(--accent-secondary) 60%, transparent)',
          gap: 4,
          flexShrink: 0,
        }}
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'list'}
          onClick={() => setTab('list')}
          style={{
            padding: '7px 15px',
            borderRadius: 999,
            fontSize: 12.5,
            fontWeight: 700,
            background: tab === 'list' ? 'var(--accent-primary)' : 'transparent',
            color: tab === 'list' ? 'var(--surface-card)' : 'var(--text-secondary)',
            transition: 'all 200ms ease',
          }}
        >
          Papan Pesan ({sortedCapsules.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'create'}
          onClick={() => setTab('create')}
          style={{
            padding: '7px 15px',
            borderRadius: 999,
            fontSize: 12.5,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            background: tab === 'create' ? 'var(--accent-primary)' : 'transparent',
            color: tab === 'create' ? 'var(--surface-card)' : 'var(--text-secondary)',
            transition: 'all 200ms ease',
          }}
        >
          <MailPlus size={13} />
          Tulis Pesan Baru
        </button>
      </div>

      {tab === 'list' ? (
        <div
          style={{
            width: '100%',
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {/* Wooden-Framed Chalkboard */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              flex: 1,
              minHeight: 0,
              borderRadius: 20,
              padding: '14px 14px 20px',
              background:
                'radial-gradient(circle at 25% 20%, #2F4036 0%, #223028 65%, #1A2620 100%)',
              border: '8px solid #8A6141',
              boxShadow:
                'inset 0 0 24px rgba(0, 0, 0, 0.45), 0 14px 28px -8px rgba(0, 0, 0, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              overflow: 'hidden',
            }}
          >
            {/* Chalkboard Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px dashed rgba(255, 255, 255, 0.22)',
                paddingBottom: 7,
              }}
            >
              <span
                className="font-handwriting"
                style={{
                  fontSize: 22,
                  color: 'rgba(247, 244, 236, 0.92)',
                  letterSpacing: '0.02em',
                }}
              >
                Papan Tulis Pesan Waktu ✦
              </span>
              <span
                className="font-handwriting"
                style={{ fontSize: 15, color: 'rgba(247, 244, 236, 0.7)' }}
              >
                Tempel &amp; buka suratnya
              </span>
            </div>

            {/* Pinned Paper Notes Stacked Top-to-Bottom on Chalkboard */}
            <div
              style={{
                flex: 1,
                minHeight: 0,
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                padding: '12px 8px 14px',
              }}
            >
              {sortedCapsules.length === 0 ? (
                <div
                  style={{
                    margin: 'auto',
                    textAlign: 'center',
                    color: 'rgba(247, 244, 236, 0.8)',
                    padding: 16,
                  }}
                >
                  <p className="font-handwriting" style={{ fontSize: 22 }}>
                    Papan tulis masih kosong~
                  </p>
                  <button
                    type="button"
                    onClick={() => setTab('create')}
                    className="btn-primary"
                    style={{ marginTop: 10, fontSize: 12.5, padding: '8px 16px' }}
                  >
                    <MailPlus size={14} /> Tulis Pesan Pertama
                  </button>
                </div>
              ) : (
                sortedCapsules.map((cap, idx) => {
                  const countdown = getCountdownToIso(cap.unlock_at, now);
                  const isEven = idx % 2 === 0;
                  const tilt = NOTE_TILTS[idx % NOTE_TILTS.length];
                  return (
                    <div
                      key={cap.id}
                      className="keepsake-card"
                      style={{
                        position: 'relative',
                        alignSelf: isEven ? 'flex-start' : 'flex-end',
                        width: 'min(320px, 88%)',
                        padding: '18px 14px 13px',
                        borderRadius: 12,
                        transform: `rotate(${tilt}deg)`,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 9,
                        boxShadow: '0 10px 18px rgba(0,0,0,0.32)',
                      }}
                    >
                      {/* Push-pin / Magnet Dot */}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: -7,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: 14,
                          height: 14,
                          borderRadius: '50%',
                          background: countdown.isUnlocked
                            ? 'var(--status-unlocked)'
                            : 'var(--status-locked)',
                          border: '2px solid #FFFFFF',
                          boxShadow: '0 2px 5px rgba(0,0,0,0.35)',
                          zIndex: 4,
                        }}
                      />

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                        <span style={{ fontSize: 20 }}>{cap.sticker}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 4,
                              fontSize: 10.5,
                              fontWeight: 700,
                              padding: '3px 8px',
                              borderRadius: 999,
                              background: countdown.isUnlocked
                                ? 'color-mix(in srgb, var(--status-unlocked) 18%, var(--surface-card))'
                                : 'color-mix(in srgb, var(--status-locked) 18%, var(--surface-card))',
                              color: countdown.isUnlocked ? 'var(--status-unlocked)' : 'var(--status-locked)',
                            }}
                          >
                            {countdown.isUnlocked ? <LockOpen size={10} /> : <Lock size={10} />}
                            {countdown.isUnlocked ? 'Terbuka' : 'Terkunci'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteCapsule(cap.id)}
                            aria-label={`Hapus pesan ${cap.title}`}
                            title="Hapus pesan"
                            style={{
                              width: 24,
                              height: 24,
                              borderRadius: '50%',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              background: 'color-mix(in srgb, var(--status-locked) 14%, transparent)',
                              color: 'var(--status-locked)',
                            }}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-display" style={{ fontSize: 16, lineHeight: 1.25 }}>
                          {cap.title}
                        </h3>
                        <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 3 }}>
                          Dari: <strong>{cap.sender_name}</strong> • {formatIndonesianDate(cap.unlock_at, true)}
                        </p>
                      </div>

                      {countdown.isUnlocked ? (
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => setReadingCapsule(cap)}
                          style={{ width: '100%', padding: '7px 10px', fontSize: 12 }}
                        >
                          <LockOpen size={13} />
                          <span>Baca Surat</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={onLockedTap}
                          style={{
                            width: '100%',
                            padding: '7px 8px',
                            borderRadius: 11,
                            background: 'var(--bg-primary)',
                            border: '1px dashed var(--status-locked)',
                            textAlign: 'center',
                          }}
                        >
                          <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>Dibuka dalam</div>
                          <div
                            className="tabular-nums"
                            style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--status-locked)', marginTop: 1 }}
                          >
                            {countdown.formattedSummary}
                          </div>
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Chalk Sticks on Bottom Ledge */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: 5,
                right: 18,
                display: 'flex',
                gap: 8,
                opacity: 0.85,
              }}
            >
              <span style={{ width: 28, height: 5, borderRadius: 3, background: '#F5F2EB', transform: 'rotate(-4deg)' }} />
              <span style={{ width: 22, height: 5, borderRadius: 3, background: '#F4C2C2', transform: 'rotate(3deg)' }} />
            </div>
          </div>

          {/* Backup JSON Export / Import */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, flexWrap: 'wrap', flexShrink: 0 }}>
            <button type="button" onClick={handleExportJson} className="btn-soft" style={{ fontSize: 11.5, padding: '5px 11px' }}>
              <Download size={13} /> Ekspor Cadangan
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-soft"
              style={{ fontSize: 11.5, padding: '5px 11px' }}
            >
              <Upload size={13} /> Impor Kapsul
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              style={{ display: 'none' }}
            />
            {feedbackNotice && (
              <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--status-unlocked)' }}>
                {feedbackNotice}
              </span>
            )}
          </div>
        </div>
      ) : (
        /* Create Time Message Form */
        <form
          onSubmit={handleCreateSubmit}
          className="keepsake-card"
          style={{
            width: '100%',
            maxWidth: 460,
            padding: '18px 18px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            margin: 'auto 0',
          }}
        >
          <div className="washi-tape" />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <h2 className="font-display" style={{ fontSize: 19 }}>
              Tempel Pesan Baru di Papan
            </h2>
            <div style={{ display: 'flex', gap: 4 }}>
              {STICKER_OPTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSticker(s)}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    fontSize: 14,
                    background:
                      sticker === s
                        ? 'color-mix(in srgb, var(--accent-secondary) 60%, transparent)'
                        : 'transparent',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Nama pengirim"
              required
              style={{
                padding: '8px 12px',
                borderRadius: 12,
                background: 'var(--bg-primary)',
                border: '1px solid var(--accent-secondary)',
                fontSize: 13,
                outline: 'none',
              }}
            />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul surat..."
              required
              style={{
                padding: '8px 12px',
                borderRadius: 12,
                background: 'var(--bg-primary)',
                border: '1px solid var(--accent-secondary)',
                fontSize: 13,
                outline: 'none',
              }}
            />
          </div>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Tulis pesan hangat untuk dibuka pada bulan atau tahun mendatang..."
            required
            rows={3}
            style={{
              padding: '10px 12px',
              borderRadius: 12,
              background: 'var(--bg-primary)',
              border: '1px solid var(--accent-secondary)',
              fontSize: 13.5,
              resize: 'none',
              outline: 'none',
              lineHeight: 1.5,
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <label htmlFor="unlock-at-input" style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Waktu Buka (bebas pilih bulan &amp; tahun masa depan):
            </label>
            <input
              id="unlock-at-input"
              type="datetime-local"
              value={unlockAt}
              onChange={(e) => setUnlockAt(e.target.value)}
              required
              style={{
                padding: '8px 12px',
                borderRadius: 12,
                background: 'var(--bg-primary)',
                border: '1px solid var(--accent-secondary)',
                fontSize: 13,
                outline: 'none',
              }}
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 2 }}>
            <Send size={14} />
            <span>Segel &amp; Tempel di Papan</span>
          </button>
        </form>
      )}

      {/* Unlocked Letter Modal */}
      {readingCapsule && (
        <div
          className="layer-modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setReadingCapsule(null)}
        >
          <div
            className="keepsake-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 440,
              maxHeight: '80dvh',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div className="washi-tape" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="stamp-badge">
                {readingCapsule.sticker} Dibuat {formatFullIndonesianDate(readingCapsule.created_at)}
              </span>
              <button
                type="button"
                onClick={() => setReadingCapsule(null)}
                aria-label="Tutup surat"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'color-mix(in srgb, var(--accent-secondary) 32%, transparent)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={15} />
              </button>
            </div>

            <h3 className="font-display" style={{ fontSize: 22 }}>
              {readingCapsule.title}
            </h3>

            <div style={{ overflowY: 'auto', fontSize: 14.5, lineHeight: 1.7, color: 'var(--text-primary)' }}>
              {readingCapsule.message_content}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: 10,
                borderTop: '1px dashed var(--accent-secondary)',
              }}
            >
              <span className="font-handwriting" style={{ fontSize: 20, color: 'var(--accent-primary)' }}>
                — {readingCapsule.sender_name}
              </span>
              <button
                type="button"
                onClick={() => handleDeleteCapsule(readingCapsule.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 12,
                  color: 'var(--status-locked)',
                  fontWeight: 600,
                }}
              >
                <Trash2 size={13} /> Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
