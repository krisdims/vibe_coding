import React, { useRef, useState } from 'react';
import {
  Check,
  Moon,
  Music,
  Palette,
  Pause,
  Play,
  Save,
  Settings,
  SkipForward,
  Sun,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { THEMES } from '../data/themes';
import { SongTrack, ThemeConfig, ThemeId } from '../types';

interface SettingsModalProps {
  currentTheme: ThemeConfig;
  onSelectTheme: (id: ThemeId) => void;
  tracks: SongTrack[];
  currentTrackIndex: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onSelectTrack: (index: number) => void;
  onUploadTrack: (file: File, title: string, themeScope: ThemeId | 'all') => Promise<void>;
  onDeleteCustomTrack: (id: string) => void;
  cloudSyncReady?: boolean | null;
  onSaveSettingsToCloud?: () => Promise<string>;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  currentTheme,
  onSelectTheme,
  tracks,
  currentTrackIndex,
  isPlaying,
  onTogglePlay,
  onNextTrack,
  onSelectTrack,
  onUploadTrack,
  onDeleteCustomTrack,
  cloudSyncReady,
  onSaveSettingsToCloud,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [customTitle, setCustomTitle] = useState('');
  const [themeScope, setThemeScope] = useState<'current' | 'all'>('current');
  const [isUploading, setIsUploading] = useState(false);
  const audioInputRef = useRef<HTMLInputElement | null>(null);

  const currentTrack = tracks[currentTrackIndex] ?? tracks[0];
  const shortThemeName = currentTheme.name.split('&')[0].trim();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    setCustomTitle(cleanName);
    setShowUploadForm(true);
    e.target.value = '';
  };

  const handleConfirmUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || isUploading) return;
    setIsUploading(true);
    try {
      const targetScope: ThemeId | 'all' = themeScope === 'current' ? currentTheme.id : 'all';
      await onUploadTrack(selectedFile, customTitle.trim() || selectedFile.name, targetScope);
      setSelectedFile(null);
      setCustomTitle('');
      setShowUploadForm(false);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="hud-pill"
        aria-label="Pengaturan tema dan musik"
        title="Pengaturan Tema & Musik"
        style={{ padding: '7px 10px', color: 'var(--text-primary)' }}
      >
        <Settings size={15} style={{ color: 'var(--accent-primary)' }} />
      </button>

      {isOpen && (
        <div
          className="layer-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Pengaturan tema dan musik"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="keepsake-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 560,
              maxHeight: '84dvh',
              display: 'flex',
              flexDirection: 'column',
              padding: 20,
              gap: 16,
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h2 className="font-display" style={{ fontSize: 20 }}>
                  Pengaturan Ruang Kenangan
                </h2>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                  Atur musik latar &amp; pilih nuansa warna dalam satu tempat.
                </p>
                {cloudSyncReady !== undefined && cloudSyncReady !== null && (
                  <div
                    style={{
                      marginTop: 5,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '2px 9px',
                      borderRadius: 999,
                      background: cloudSyncReady
                        ? 'color-mix(in srgb, var(--status-unlocked) 18%, var(--bg-primary))'
                        : 'color-mix(in srgb, var(--status-locked) 16%, var(--bg-primary))',
                      color: cloudSyncReady ? 'var(--status-unlocked)' : 'var(--status-locked)',
                    }}
                  >
                    {cloudSyncReady
                      ? '☁️ Sinkronisasi Cloud Aktif (Laptop ↔ HP)'
                      : '⚠️ Mode Lokal — Jalankan schema.sql di Supabase agar sinkron ke HP'}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {onSaveSettingsToCloud && (
                  <button
                    type="button"
                    disabled={isSavingSettings}
                    onClick={async () => {
                      setIsSavingSettings(true);
                      try {
                        const msg = await onSaveSettingsToCloud();
                        setSaveFeedback(msg);
                        window.setTimeout(() => setSaveFeedback(null), 3500);
                      } finally {
                        setIsSavingSettings(false);
                      }
                    }}
                    aria-label="Simpan pengaturan ke Cloud"
                    title="Simpan pengaturan ke Cloud"
                    className="btn-primary"
                    style={{
                      width: 32,
                      height: 32,
                      padding: 0,
                      borderRadius: '50%',
                    }}
                  >
                    <Save size={14} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Tutup pengaturan"
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'color-mix(in srgb, var(--accent-secondary) 28%, transparent)',
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            {saveFeedback && (
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  textAlign: 'center',
                  color: saveFeedback.startsWith('Gagal')
                    ? 'var(--status-locked)'
                    : 'var(--status-unlocked)',
                }}
              >
                {saveFeedback}
              </div>
            )}

            {/* Unified Scrollable Body */}
            <div style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16, paddingRight: 4 }}>
              {/* Music Section */}
              <div
                style={{
                  padding: 14,
                  borderRadius: 16,
                  background: 'var(--bg-primary)',
                  border: '1px solid color-mix(in srgb, var(--accent-secondary) 60%, transparent)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className={`vinyl-disc ${isPlaying ? 'spinning' : ''}`} aria-hidden="true" />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13.5, fontWeight: 700 }}>
                        <Music size={13} style={{ color: 'var(--accent-primary)' }} />
                        <span>{currentTrack.title}</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 1 }}>
                        {currentTrack.artist} • {isPlaying ? 'Sedang diputar' : 'Dijeda'}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <button
                      type="button"
                      onClick={onTogglePlay}
                      className="btn-primary"
                      style={{ padding: '7px 14px', fontSize: 12.5 }}
                    >
                      {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                      <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={onNextTrack}
                      className="btn-soft"
                      aria-label="Lagu berikutnya"
                      style={{ padding: '7px 10px' }}
                    >
                      <SkipForward size={14} />
                    </button>
                  </div>
                </div>

                {/* Track List + Custom Theme Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {tracks.map((tr, idx) => {
                    const active = idx === currentTrackIndex;
                    const linkedTheme =
                      tr.themeId && tr.themeId !== 'all'
                        ? THEMES.find((t) => t.id === tr.themeId)?.name.split('&')[0].trim()
                        : null;
                    return (
                      <div
                        key={tr.id}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          padding: '4px 10px',
                          borderRadius: 999,
                          background: active
                            ? 'var(--accent-primary)'
                            : 'color-mix(in srgb, var(--accent-secondary) 28%, var(--surface-card))',
                          color: active ? 'var(--surface-card)' : 'var(--text-primary)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectTrack(idx)}
                          style={{
                            fontSize: 11.5,
                            fontWeight: 600,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                          }}
                        >
                          <span>{idx + 1}. {tr.title}</span>
                          {linkedTheme && (
                            <span
                              style={{
                                fontSize: 10,
                                opacity: 0.85,
                                padding: '1px 6px',
                                borderRadius: 999,
                                background: 'rgba(0,0,0,0.12)',
                              }}
                            >
                              {linkedTheme}
                            </span>
                          )}
                        </button>
                        {tr.isCustom && (
                          <button
                            type="button"
                            onClick={() => onDeleteCustomTrack(tr.id)}
                            aria-label={`Hapus lagu ${tr.title}`}
                            style={{ display: 'inline-flex', alignItems: 'center', opacity: 0.85, marginLeft: 2 }}
                          >
                            <Trash2 size={11} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Upload Music Trigger & Form */}
                <div style={{ paddingTop: 4, borderTop: '1px dashed color-mix(in srgb, var(--accent-secondary) 60%, transparent)' }}>
                  <input
                    ref={audioInputRef}
                    type="file"
                    accept="audio/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                  {!showUploadForm ? (
                    <button
                      type="button"
                      onClick={() => audioInputRef.current?.click()}
                      className="btn-soft"
                      style={{ fontSize: 11.5, padding: '6px 12px' }}
                    >
                      <Upload size={13} />
                      <span>Upload Musik Sendiri (MP3/WAV)</span>
                    </button>
                  ) : (
                    <form
                      onSubmit={handleConfirmUpload}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                        padding: 10,
                        borderRadius: 12,
                        background: 'var(--surface-card)',
                        border: '1px solid var(--accent-secondary)',
                      }}
                    >
                      <div style={{ fontSize: 12, fontWeight: 700 }}>
                        Pasang Lagu Baru
                      </div>
                      <input
                        type="text"
                        value={customTitle}
                        onChange={(e) => setCustomTitle(e.target.value)}
                        placeholder="Judul lagu..."
                        required
                        style={{
                          padding: '7px 10px',
                          borderRadius: 10,
                          background: 'var(--bg-primary)',
                          border: '1px solid var(--accent-secondary)',
                          fontSize: 12.5,
                          outline: 'none',
                        }}
                      />
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        <button
                          type="button"
                          onClick={() => setThemeScope('current')}
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            padding: '5px 10px',
                            borderRadius: 999,
                            background:
                              themeScope === 'current'
                                ? 'var(--accent-primary)'
                                : 'color-mix(in srgb, var(--accent-secondary) 28%, transparent)',
                            color: themeScope === 'current' ? 'var(--surface-card)' : 'var(--text-primary)',
                          }}
                        >
                          Sesuaikan Tema: {shortThemeName}
                        </button>
                        <button
                          type="button"
                          onClick={() => setThemeScope('all')}
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            padding: '5px 10px',
                            borderRadius: 999,
                            background:
                              themeScope === 'all'
                                ? 'var(--accent-primary)'
                                : 'color-mix(in srgb, var(--accent-secondary) 28%, transparent)',
                            color: themeScope === 'all' ? 'var(--surface-card)' : 'var(--text-primary)',
                          }}
                        >
                          Untuk Semua Tema
                        </button>
                      </div>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button type="submit" className="btn-primary" disabled={isUploading} style={{ fontSize: 12, padding: '7px 14px' }}>
                          {isUploading ? 'Menyimpan...' : 'Simpan & Putar'}
                        </button>
                        <button
                          type="button"
                          className="btn-soft"
                          onClick={() => {
                            setShowUploadForm(false);
                            setSelectedFile(null);
                          }}
                          style={{ fontSize: 12, padding: '7px 12px' }}
                        >
                          Batal
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* Theme Section (without count label) */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                  <Palette size={15} style={{ color: 'var(--accent-primary)' }} />
                  <h3 style={{ fontSize: 14, fontWeight: 700 }}>Nuansa Tema</h3>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(215px, 1fr))',
                    gap: 10,
                  }}
                >
                  {THEMES.map((t) => {
                    const active = t.id === currentTheme.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onSelectTheme(t.id)}
                        style={{
                          textAlign: 'left',
                          padding: 11,
                          borderRadius: 15,
                          background: t.tokens.bgPrimary,
                          color: t.tokens.textPrimary,
                          border: active
                            ? `2px solid ${t.tokens.accentPrimary}`
                            : `1px solid ${t.tokens.accentSecondary}`,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 7,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                            <span
                              style={{
                                width: 13,
                                height: 13,
                                borderRadius: '50%',
                                background: t.tokens.accentPrimary,
                                border: '1px solid rgba(0,0,0,0.12)',
                              }}
                            />
                            <span
                              style={{
                                width: 13,
                                height: 13,
                                borderRadius: '50%',
                                background: t.tokens.accentSecondary,
                                border: '1px solid rgba(0,0,0,0.12)',
                              }}
                            />
                            <span
                              style={{
                                width: 13,
                                height: 13,
                                borderRadius: '50%',
                                background: t.tokens.surfaceCard,
                                border: '1px solid rgba(0,0,0,0.12)',
                              }}
                            />
                          </div>

                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11 }}>
                            {t.isDark ? <Moon size={12} /> : <Sun size={12} />}
                            {active && (
                              <span
                                style={{
                                  width: 17,
                                  height: 17,
                                  borderRadius: '50%',
                                  background: t.tokens.accentPrimary,
                                  color: t.isDark ? '#181B2C' : '#FFFFFF',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <Check size={11} />
                              </span>
                            )}
                          </span>
                        </div>

                        <div>
                          <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.25 }}>{t.name}</div>
                          <div style={{ fontSize: 11, color: t.tokens.textSecondary, marginTop: 2 }}>
                            {t.subtitle}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
