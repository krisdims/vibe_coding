import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Flower2,
  Heart,
  ImagePlus,
  Layers,
  MapPin,
  RotateCw,
  Trash2,
  X,
} from 'lucide-react';
import { PHOTO_MEMORIES } from '../data/memories';
import {
  deleteRemotePhoto,
  fetchRemotePhotos,
  uploadAndSaveRemotePhoto,
} from '../services/supabaseService';
import { PhotoMemory } from '../types';
import { compressImageToDataUrl } from '../utils/mediaDb';
import { formatIndonesianDate } from '../utils/time';

const CUSTOM_PHOTOS_KEY = 'ourmoments_custom_photos_v1';

function loadCustomPhotos(): PhotoMemory[] {
  try {
    const raw = localStorage.getItem(CUSTOM_PHOTOS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PhotoMemory[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

const PolaroidArtwork: React.FC<{ scene: PhotoMemory['scene'] }> = ({ scene }) => {
  switch (scene) {
    case 'rainy-cafe':
      return (
        <svg viewBox="0 0 280 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="cafeBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7C3B3" />
              <stop offset="100%" stopColor="#F2E4D8" />
            </linearGradient>
          </defs>
          <rect width="280" height="220" fill="url(#cafeBg)" />
          <rect x="42" y="24" width="196" height="120" rx="10" fill="#A5B8C8" opacity="0.6" stroke="#7A5C4B" strokeWidth="3" />
          <line x1="140" y1="24" x2="140" y2="144" stroke="#7A5C4B" strokeWidth="2.5" />
          <path d="M68 42 L60 66 M95 54 L87 78 M172 38 L164 62 M205 64 L197 88 M112 96 L104 120" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <rect x="0" y="156" width="280" height="64" fill="#9C6B4E" />
          <rect x="86" y="138" width="32" height="26" rx="5" fill="#FFFDF9" stroke="#3B281E" strokeWidth="2" />
          <path d="M118 144 C126 144, 126 158, 118 158" stroke="#3B281E" strokeWidth="2" fill="none" />
          <rect x="160" y="140" width="32" height="24" rx="5" fill="#F6C1CC" stroke="#3B281E" strokeWidth="2" />
          <path d="M192 146 C200 146, 200 158, 192 158" stroke="#3B281E" strokeWidth="2" fill="none" />
          <path d="M98 132 Q94 122 102 114 M174 134 Q170 124 178 116" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
        </svg>
      );
    case 'seaside':
      return (
        <svg viewBox="0 0 280 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="seaSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5C0A3" />
              <stop offset="60%" stopColor="#FBE3C6" />
              <stop offset="100%" stopColor="#A7C4D4" />
            </linearGradient>
          </defs>
          <rect width="280" height="220" fill="url(#seaSky)" />
          <circle cx="140" cy="108" r="30" fill="#FFE8A3" opacity="0.9" />
          <path d="M0 124 Q70 116 140 124 T280 124 L280 170 L0 170 Z" fill="#6D9FAE" />
          <path d="M0 144 Q75 136 150 146 T280 142 L280 176 L0 176 Z" fill="#89B9C4" />
          <path d="M0 165 Q90 158 180 166 T280 164 L280 220 L0 220 Z" fill="#E8D2B5" />
        </svg>
      );
    case 'picnic':
      return (
        <svg viewBox="0 0 280 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <rect width="280" height="220" fill="#DCEEF7" />
          <circle cx="72" cy="52" r="20" fill="#FFFFFF" opacity="0.9" />
          <circle cx="94" cy="48" r="24" fill="#FFFFFF" opacity="0.9" />
          <circle cx="116" cy="54" r="18" fill="#FFFFFF" opacity="0.9" />
          <path d="M0 148 Q95 114 280 146 L280 220 L0 220 Z" fill="#A5C49E" />
          <polygon points="56,174 224,174 248,214 32,214" fill="#F6C1CC" />
          <rect x="118" y="152" width="44" height="26" rx="5" fill="#C48B5C" />
        </svg>
      );
    case 'starry-night':
      return (
        <svg viewBox="0 0 280 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="nightGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B2138" />
              <stop offset="100%" stopColor="#3B4570" />
            </linearGradient>
          </defs>
          <rect width="280" height="220" fill="url(#nightGrad)" />
          <path d="M210 34 C194 38, 184 52, 186 68 C188 82, 200 92, 214 93 C196 96, 178 83, 176 64 C174 44, 190 29, 210 34 Z" fill="#F4DC9C" />
          <circle cx="52" cy="48" r="2.2" fill="#FFF7D6" />
          <circle cx="96" cy="34" r="1.6" fill="#FFF7D6" />
          <circle cx="132" cy="68" r="2.5" fill="#FFF7D6" />
          <rect x="0" y="168" width="280" height="52" fill="#131626" />
        </svg>
      );
    case 'sunset-walk':
      return (
        <svg viewBox="0 0 280 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="sunsetWalk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D97B54" />
              <stop offset="55%" stopColor="#F5BA8C" />
              <stop offset="100%" stopColor="#FCE7C8" />
            </linearGradient>
          </defs>
          <rect width="280" height="220" fill="url(#sunsetWalk)" />
          <circle cx="140" cy="116" r="34" fill="#FFF3D1" opacity="0.85" />
          <circle cx="44" cy="96" r="38" fill="#7D5A44" opacity="0.6" />
          <circle cx="236" cy="92" r="42" fill="#7D5A44" opacity="0.6" />
          <polygon points="116,154 164,154 230,220 50,220" fill="#B5896B" />
        </svg>
      );
    case 'lanterns':
    default:
      return (
        <svg viewBox="0 0 280 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="lanternSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2B213A" />
              <stop offset="100%" stopColor="#6D4B63" />
            </linearGradient>
          </defs>
          <rect width="280" height="220" fill="url(#lanternSky)" />
          {[
            { x: 64, y: 66, s: 1 },
            { x: 142, y: 46, s: 1.2 },
            { x: 208, y: 80, s: 0.9 },
            { x: 102, y: 112, s: 0.85 },
          ].map((l, i) => (
            <g key={i} transform={`translate(${l.x}, ${l.y}) scale(${l.s})`}>
              <ellipse cx="0" cy="0" rx="14" ry="18" fill="#F6AE5B" opacity="0.28" />
              <rect x="-9" y="-12" width="18" height="22" rx="5" fill="#F8C471" />
            </g>
          ))}
          <path d="M0 184 Q140 166 280 186 L280 220 L0 220 Z" fill="#1E1729" />
        </svg>
      );
  }
};

export const AlbumPage: React.FC = () => {
  const [customPhotos, setCustomPhotos] = useState<PhotoMemory[]>(loadCustomPhotos);
  const [stage, setStage] = useState<'envelopes' | 'album'>('envelopes');
  const [openingEnvelope, setOpeningEnvelope] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>('Semua');
  const [layoutMode, setLayoutMode] = useState<'polaroid' | 'flower' | 'love-envelope'>('polaroid');

  // Focused 3D-flippable Polaroid Modal
  const [focusedPhoto, setFocusedPhoto] = useState<PhotoMemory | null>(null);
  const [isModalFlipped, setIsModalFlipped] = useState(false);

  // Upload photo modal state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [photoDate, setPhotoDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [photoLabel, setPhotoLabel] = useState('');
  const [photoLocation, setPhotoLocation] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoStory, setPhotoStory] = useState('');
  const [isProcessingImg, setIsProcessingImg] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_PHOTOS_KEY, JSON.stringify(customPhotos));
    } catch {
      // ignore quota errors
    }
  }, [customPhotos]);

  // Sync custom uploaded photos from Supabase on mount
  useEffect(() => {
    let active = true;
    fetchRemotePhotos().then((remote) => {
      if (!active || !remote) return;
      if (remote.length > 0) {
        setCustomPhotos(remote);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const allPhotos = useMemo(() => {
    return [...PHOTO_MEMORIES, ...customPhotos].sort((a, b) => a.date.localeCompare(b.date));
  }, [customPhotos]);

  const yearOptions = useMemo(() => {
    const years = Array.from(new Set(allPhotos.map((p) => p.date.slice(0, 4)))).sort();
    return ['Semua', ...years];
  }, [allPhotos]);

  const filteredPhotos = useMemo(() => {
    if (selectedYear === 'Semua') return allPhotos;
    return allPhotos.filter((p) => p.date.startsWith(selectedYear));
  }, [allPhotos, selectedYear]);

  const handleOpenEnvelope = (yr: string) => {
    setOpeningEnvelope(yr);
    window.setTimeout(() => {
      setSelectedYear(yr);
      setOpeningEnvelope(null);
      setStage('album');
    }, 340);
  };

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsProcessingImg(true);
    try {
      const compressed = await compressImageToDataUrl(file);
      setPreviewUrl(compressed);
    } finally {
      setIsProcessingImg(false);
      e.target.value = '';
    }
  };

  const handleSavePhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewUrl || !photoCaption.trim()) return;

    const id = `custom-photo-${Date.now()}`;
    const meta = {
      date: photoDate,
      label: photoLabel.trim() || `Kenangan ${photoDate.slice(0, 4)}`,
      location: photoLocation.trim() || 'Ruang Kita',
      caption: photoCaption.trim(),
      story: photoStory.trim() || photoCaption.trim(),
    };

    const remoteSaved = await uploadAndSaveRemotePhoto(id, previewUrl, meta);
    const newPhoto: PhotoMemory = remoteSaved ?? {
      id,
      ...meta,
      scene: 'sunset-walk',
      imageUrl: previewUrl,
      isCustom: true,
    };

    const targetYr = photoDate.slice(0, 4);
    setCustomPhotos((prev) => [...prev, newPhoto]);
    setSelectedYear(targetYr);
    setStage('album');
    setShowUploadModal(false);
    setPreviewUrl('');
    setPhotoLabel('');
    setPhotoLocation('');
    setPhotoCaption('');
    setPhotoStory('');
  };

  const handleDeletePhoto = (id: string) => {
    setCustomPhotos((prev) => prev.filter((p) => p.id !== id));
    void deleteRemotePhoto(id);
    setFocusedPhoto(null);
    setIsModalFlipped(false);
  };

  const openPhotoModal = (photo: PhotoMemory) => {
    setFocusedPhoto(photo);
    setIsModalFlipped(false);
  };

  // Compute radial coordinates for Flower Collage (adapts to any photo count)
  const flowerNodes = useMemo(() => {
    const n = filteredPhotos.length;
    if (n === 0) return [];
    if (n === 1) {
      return [{ photo: filteredPhotos[0], x: 50, y: 46, isCenter: true, rotate: 0, size: 112 }];
    }

    const nodes: {
      photo: PhotoMemory;
      x: number;
      y: number;
      isCenter: boolean;
      rotate: number;
      size: number;
    }[] = [];

    // Center pistil photo
    nodes.push({ photo: filteredPhotos[0], x: 50, y: 46, isCenter: true, rotate: 0, size: 86 });

    const petals = filteredPhotos.slice(1);
    const innerMax = Math.min(petals.length, 6);
    const outerPetals = petals.slice(6);

    for (let i = 0; i < innerMax; i++) {
      const angle = (i / innerMax) * Math.PI * 2 - Math.PI / 2;
      const rx = 31;
      const ry = 29;
      nodes.push({
        photo: petals[i],
        x: 50 + Math.cos(angle) * rx,
        y: 46 + Math.sin(angle) * ry,
        isCenter: false,
        rotate: (angle * 180) / Math.PI + 90,
        size: innerMax <= 4 ? 88 : 76,
      });
    }

    for (let j = 0; j < outerPetals.length; j++) {
      const angle = (j / outerPetals.length) * Math.PI * 2 - Math.PI / 2 + 0.35;
      nodes.push({
        photo: outerPetals[j],
        x: 50 + Math.cos(angle) * 43,
        y: 46 + Math.sin(angle) * 40,
        isCenter: false,
        rotate: (angle * 180) / Math.PI + 90,
        size: 62,
      });
    }

    return nodes;
  }, [filteredPhotos]);

  return (
    <section
      className="layer-page page-enter"
      aria-label="Album kenangan interaktif"
      style={{ gap: 10, justifyContent: 'flex-start', paddingTop: 68 }}
    >
      {/* Header Controls */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {stage === 'album' && (
            <button
              type="button"
              onClick={() => setStage('envelopes')}
              className="btn-soft"
              style={{ padding: '6px 10px', fontSize: 11.5 }}
              title="Kembali ke amplop tahun"
            >
              <ArrowLeft size={13} />
              <span>Amplop</span>
            </button>
          )}
          <h2 className="font-display" style={{ fontSize: 'clamp(19px, 3vw, 24px)' }}>
            {stage === 'envelopes' ? 'Pilih Amplop Tahun' : `Album ${selectedYear}`}
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {stage === 'album' && (
            <button
              type="button"
              onClick={() =>
                setLayoutMode((m) =>
                  m === 'polaroid' ? 'flower' : m === 'flower' ? 'love-envelope' : 'polaroid'
                )
              }
              className="btn-soft"
              style={{ padding: '6px 11px', fontSize: 11.5 }}
              title="Ubah gaya tampilan album"
            >
              {layoutMode === 'polaroid' ? (
                <>
                  <Flower2 size={13} />
                  <span>Kolase Bunga</span>
                </>
              ) : layoutMode === 'flower' ? (
                <>
                  <Heart size={13} />
                  <span>Amplop Love</span>
                </>
              ) : (
                <>
                  <Layers size={13} />
                  <span>Tempelan Polaroid</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowUploadModal(true)}
            className="btn-primary"
            style={{ padding: '6px 12px', fontSize: 11.5 }}
          >
            <ImagePlus size={13} />
            <span>Tambah Foto</span>
          </button>
        </div>
      </div>

      {/* STAGE 1: Year Envelopes (no counts in parentheses) */}
      {stage === 'envelopes' ? (
        <div
          style={{
            width: '100%',
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(136px, 1fr))',
            gap: 14,
            alignContent: 'center',
            padding: '10px 4px',
          }}
        >
          {yearOptions.map((yr) => {
            const isOpening = openingEnvelope === yr;
            return (
              <button
                key={yr}
                type="button"
                onClick={() => handleOpenEnvelope(yr)}
                className="keepsake-card"
                style={{
                  padding: '20px 12px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 10,
                  transform: isOpening ? 'scale(1.06) translateY(-4px)' : 'scale(1)',
                  transition: 'transform 260ms var(--ease-spring)',
                }}
              >
                {/* Love-Shaped Envelope SVG with animated flap & heart seal */}
                <svg width="86" height="72" viewBox="0 0 92 78" fill="none" aria-hidden="true">
                  {/* Heart-shaped envelope silhouette */}
                  <path
                    d="M46 72 C46 72 10 50 10 26 C10 14 19 6 30 6 C38 6 43.5 11 46 16 C48.5 11 54 6 62 6 C73 6 82 14 82 26 C82 50 46 72 46 72 Z"
                    fill="var(--bg-primary)"
                    stroke="var(--accent-primary)"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  {/* Envelope inner V flap */}
                  <path
                    d={isOpening ? 'M14 24 L46 6 L78 24' : 'M14 24 L46 48 L78 24'}
                    fill="color-mix(in srgb, var(--accent-secondary) 48%, var(--surface-card))"
                    stroke="var(--accent-primary)"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Heart wax seal */}
                  <path
                    d="M46 53 C46 53 38 47.5 38 42.5 C38 39.8 40 38 42.5 38 C44.2 38 45.4 39 46 40.2 C46.6 39 47.8 38 49.5 38 C52 38 54 39.8 54 42.5 C54 47.5 46 53 46 53 Z"
                    fill="var(--accent-primary)"
                  />
                </svg>

                <span className="font-display" style={{ fontSize: 18, color: 'var(--text-primary)' }}>
                  {yr}
                </span>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Ketuk untuk buka
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        /* STAGE 2: Opened Year Album */
        <>
          {/* Quick Year Switcher Pills (no numbers in parentheses) */}
          <div className="h-strip" style={{ width: '100%', padding: '2px 0' }}>
            {yearOptions.map((yr) => {
              const active = selectedYear === yr;
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  style={{
                    flex: '0 0 auto',
                    padding: '4px 12px',
                    borderRadius: 999,
                    fontSize: 11.5,
                    fontWeight: 700,
                    background: active
                      ? 'var(--accent-primary)'
                      : 'color-mix(in srgb, var(--surface-card) 86%, transparent)',
                    color: active ? 'var(--surface-card)' : 'var(--text-secondary)',
                    border: '1px solid color-mix(in srgb, var(--accent-secondary) 55%, transparent)',
                  }}
                >
                  {yr}
                </button>
              );
            })}
          </div>

          {layoutMode === 'polaroid' ? (
            /* Left-Right Alternating Taped Polaroid Wall (adapts to photo count) */
            <div
              style={{
                position: 'relative',
                width: '100%',
                flex: 1,
                minHeight: 0,
                overflowY: 'auto',
                padding: '14px 8px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              {/* Decorative center twine line when more than 1 photo */}
              {filteredPhotos.length > 1 && (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 16,
                    bottom: 16,
                    left: '50%',
                    width: 2,
                    borderLeft: '2px dashed color-mix(in srgb, var(--accent-primary) 35%, transparent)',
                    transform: 'translateX(-50%)',
                    pointerEvents: 'none',
                  }}
                />
              )}

              {filteredPhotos.map((photo, idx) => {
                const isSingle = filteredPhotos.length === 1;
                const isLeft = idx % 2 === 0;
                const align = isSingle ? 'center' : isLeft ? 'flex-start' : 'flex-end';
                const tilt = isSingle ? -1 : isLeft ? -3.2 : 3.2;

                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => openPhotoModal(photo)}
                    className="keepsake-card"
                    style={{
                      position: 'relative',
                      alignSelf: align,
                      width: isSingle ? 'min(260px, 78%)' : 'min(220px, 64%)',
                      padding: '10px 10px 12px',
                      borderRadius: 15,
                      transform: `rotate(${tilt}deg)`,
                      textAlign: 'left',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 7,
                      zIndex: 2,
                    }}
                  >
                    <div className="washi-tape" style={{ width: 64, height: 18, top: -9 }} />

                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '4 / 3',
                        borderRadius: 9,
                        overflow: 'hidden',
                        border: '1px solid color-mix(in srgb, var(--accent-secondary) 45%, transparent)',
                      }}
                    >
                      {photo.imageUrl ? (
                        <img
                          src={photo.imageUrl}
                          alt={photo.caption}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : (
                        <PolaroidArtwork scene={photo.scene} />
                      )}
                      <span
                        className="stamp-badge"
                        style={{
                          position: 'absolute',
                          bottom: 6,
                          left: 6,
                          fontSize: 10,
                          padding: '2px 7px',
                          background: 'color-mix(in srgb, var(--surface-card) 88%, transparent)',
                        }}
                      >
                        {formatIndonesianDate(photo.date)}
                      </span>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                      <div className="font-handwriting" style={{ fontSize: 18, lineHeight: 1.15 }}>
                        {photo.caption}
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--text-secondary)', marginTop: 2 }}>
                        Ketuk untuk balik &amp; baca cerita
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : layoutMode === 'flower' ? (
            /* Flower-Shaped Collage View */
            <div
              style={{
                position: 'relative',
                width: '100%',
                flex: 1,
                minHeight: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              {/* Stem & Leaves SVG behind the flower */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 340"
                style={{
                  position: 'absolute',
                  width: 'min(340px, 88vw)',
                  height: 'min(360px, 56dvh)',
                  pointerEvents: 'none',
                  opacity: 0.48,
                }}
              >
                <path
                  d="M150 175 Q146 255 152 335"
                  stroke="var(--status-unlocked)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                <ellipse
                  cx="120"
                  cy="265"
                  rx="28"
                  ry="12"
                  transform="rotate(-28 120 265)"
                  fill="var(--status-unlocked)"
                />
                <ellipse
                  cx="182"
                  cy="285"
                  rx="26"
                  ry="11"
                  transform="rotate(24 182 285)"
                  fill="var(--status-unlocked)"
                />
              </svg>

              {/* Flower Blossom Container */}
              <div
                style={{
                  position: 'relative',
                  width: 'min(360px, 92vw)',
                  height: 'min(360px, 56dvh)',
                }}
              >
                {flowerNodes.map((node) => (
                  <button
                    key={node.photo.id}
                    type="button"
                    onClick={() => openPhotoModal(node.photo)}
                    className="keepsake-card"
                    title={node.photo.caption}
                    style={{
                      position: 'absolute',
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      width: node.size,
                      height: node.size,
                      padding: 5,
                      borderRadius: node.isCenter ? '50%' : '50% 50% 44% 16%',
                      transform: `translate(-50%, -50%) rotate(${node.rotate}deg)`,
                      zIndex: node.isCenter ? 5 : 3,
                      border: `2px solid ${
                        node.isCenter ? 'var(--accent-primary)' : 'var(--accent-secondary)'
                      }`,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: node.isCenter ? '50%' : '46% 46% 40% 12%',
                        overflow: 'hidden',
                        transform: `rotate(${-node.rotate}deg)`,
                      }}
                    >
                      {node.photo.imageUrl ? (
                        <img
                          src={node.photo.imageUrl}
                          alt={node.photo.caption}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : (
                        <PolaroidArtwork scene={node.photo.scene} />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Love-Shaped Envelope Photo Layout */
            <div
              style={{
                width: '100%',
                flex: 1,
                minHeight: 0,
                overflowY: 'auto',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(156px, 1fr))',
                gap: 14,
                padding: '10px 4px 16px',
                alignContent: 'start',
              }}
            >
              {filteredPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openPhotoModal(photo)}
                  className="keepsake-card"
                  style={{
                    padding: '12px 10px 10px',
                    borderRadius: 18,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                    transform: `rotate(${idx % 2 === 0 ? -1.8 : 1.8}deg)`,
                  }}
                >
                  {/* Love-Shaped Envelope Frame with Photo inside */}
                  <div style={{ position: 'relative', width: 126, height: 112 }}>
                    <svg
                      viewBox="0 0 120 108"
                      width="100%"
                      height="100%"
                      style={{ position: 'absolute', inset: 0 }}
                      aria-hidden="true"
                    >
                      <defs>
                        <clipPath id={`heart-clip-${photo.id}`}>
                          <path d="M60 98 C60 98 12 68 12 34 C12 18 24 8 38 8 C48 8 55 14 60 21 C65 14 72 8 82 8 C96 8 108 18 108 34 C108 68 60 98 60 98 Z" />
                        </clipPath>
                      </defs>
                      {/* Heart envelope outer border */}
                      <path
                        d="M60 101 C60 101 9 70 9 34 C9 16 22 5 38 5 C48 5 55 11 60 18 C65 11 72 5 82 5 C98 5 111 16 111 34 C111 70 60 101 60 101 Z"
                        fill="var(--bg-primary)"
                        stroke="var(--accent-primary)"
                        strokeWidth="2.5"
                      />
                    </svg>

                    {/* Photo clipped into heart envelope */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 6,
                        clipPath:
                          'path("M54 88 C54 88 8 60 8 28 C8 14 19 5 32 5 C41 5 48 11 54 17 C60 11 67 5 76 5 C89 5 100 14 100 28 C100 60 54 88 54 88 Z")',
                        overflow: 'hidden',
                      }}
                    >
                      {photo.imageUrl ? (
                        <img
                          src={photo.imageUrl}
                          alt={photo.caption}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : (
                        <PolaroidArtwork scene={photo.scene} />
                      )}
                    </div>

                    {/* Little heart wax seal at the bottom tip */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        bottom: 2,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: 'var(--accent-primary)',
                        color: 'var(--surface-card)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                      }}
                    >
                      <Heart size={11} fill="currentColor" />
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', width: '100%' }}>
                    <div
                      className="font-handwriting"
                      style={{
                        fontSize: 17,
                        lineHeight: 1.15,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {photo.caption}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--text-secondary)', marginTop: 2 }}>
                      {formatIndonesianDate(photo.date)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {/* Focused 3D Flippable Polaroid Modal */}
      {focusedPhoto && (
        <div
          className="layer-modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setFocusedPhoto(null)}
        >
          <div
            className="flip-perspective"
            onClick={(e) => {
              e.stopPropagation();
              setIsModalFlipped((f) => !f);
            }}
            style={{
              width: '100%',
              maxWidth: 330,
              height: 'min(410px, 66dvh)',
              cursor: 'pointer',
            }}
          >
            <div className={`flip-card-inner ${isModalFlipped ? 'flipped' : ''}`}>
              {/* Front */}
              <div
                className="flip-face keepsake-card"
                style={{
                  padding: '14px 14px 16px',
                  borderRadius: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div className="washi-tape" />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFocusedPhoto(null);
                  }}
                  aria-label="Tutup foto"
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    zIndex: 4,
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: 'color-mix(in srgb, var(--surface-card) 90%, transparent)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={14} />
                </button>

                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    flex: 1,
                    minHeight: 0,
                    borderRadius: 10,
                    overflow: 'hidden',
                  }}
                >
                  {focusedPhoto.imageUrl ? (
                    <img
                      src={focusedPhoto.imageUrl}
                      alt={focusedPhoto.caption}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <PolaroidArtwork scene={focusedPhoto.scene} />
                  )}
                  <span
                    className="stamp-badge"
                    style={{
                      position: 'absolute',
                      bottom: 8,
                      left: 8,
                      background: 'color-mix(in srgb, var(--surface-card) 88%, transparent)',
                    }}
                  >
                    {formatIndonesianDate(focusedPhoto.date)}
                  </span>
                </div>

                <div style={{ paddingTop: 10, textAlign: 'center' }}>
                  <div className="font-handwriting" style={{ fontSize: 22 }}>
                    {focusedPhoto.caption}
                  </div>
                  <div
                    style={{
                      marginTop: 2,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 11,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <RotateCw size={11} />
                    <span>Ketuk kartu untuk baca cerita ({focusedPhoto.label})</span>
                  </div>
                </div>
              </div>

              {/* Back */}
              <div
                className="flip-face flip-face-back keepsake-card"
                style={{
                  padding: '22px 20px',
                  borderRadius: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textAlign: 'left',
                }}
              >
                <div className="washi-tape-corner" />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span className="stamp-badge">{focusedPhoto.label}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFocusedPhoto(null);
                      }}
                      aria-label="Tutup foto"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: 'color-mix(in srgb, var(--accent-secondary) 30%, transparent)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>

                  <h3 className="font-display" style={{ fontSize: 20, marginTop: 12, marginBottom: 8 }}>
                    {focusedPhoto.caption}
                  </h3>

                  <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--text-secondary)' }}>
                    {focusedPhoto.story}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: 10,
                    borderTop: '1px dashed color-mix(in srgb, var(--accent-secondary) 70%, transparent)',
                    fontSize: 12,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <MapPin size={13} style={{ color: 'var(--accent-primary)' }} />
                    {focusedPhoto.location}
                  </span>

                  {focusedPhoto.isCustom ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeletePhoto(focusedPhoto.id);
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        color: 'var(--status-locked)',
                        fontWeight: 600,
                      }}
                    >
                      <Trash2 size={13} /> Hapus
                    </button>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <RotateCw size={12} /> Balik
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Photo Modal */}
      {showUploadModal && (
        <div
          className="layer-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Tambah foto kenangan"
          onClick={() => setShowUploadModal(false)}
        >
          <form
            onSubmit={handleSavePhoto}
            className="keepsake-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 440,
              maxHeight: '85dvh',
              overflowY: 'auto',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 className="font-display" style={{ fontSize: 19 }}>
                Tambah Foto ke Album
              </h3>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                aria-label="Tutup form foto"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'color-mix(in srgb, var(--accent-secondary) 30%, transparent)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={15} />
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImagePick}
              style={{ display: 'none' }}
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{
                width: '100%',
                height: 130,
                borderRadius: 14,
                border: '1.5px dashed var(--accent-primary)',
                background: 'var(--bg-primary)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              {previewUrl ? (
                <img src={previewUrl} alt="Pratinjau foto" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <>
                  <ImagePlus size={22} style={{ color: 'var(--accent-primary)' }} />
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {isProcessingImg ? 'Memproses gambar...' : 'Pilih Foto dari Perangkat'}
                  </span>
                </>
              )}
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Tanggal (Amplop {photoDate.slice(0, 4)})
                </label>
                <input
                  type="date"
                  value={photoDate}
                  onChange={(e) => setPhotoDate(e.target.value)}
                  required
                  style={{
                    padding: '7px 10px',
                    borderRadius: 10,
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--accent-secondary)',
                    fontSize: 12.5,
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Label Momen
                </label>
                <input
                  type="text"
                  value={photoLabel}
                  onChange={(e) => setPhotoLabel(e.target.value)}
                  placeholder="Misal: Liburan"
                  style={{
                    padding: '7px 10px',
                    borderRadius: 10,
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--accent-secondary)',
                    fontSize: 12.5,
                  }}
                />
              </div>
            </div>

            <input
              type="text"
              value={photoCaption}
              onChange={(e) => setPhotoCaption(e.target.value)}
              placeholder="Caption singkat di bawah Polaroid..."
              required
              style={{
                padding: '8px 12px',
                borderRadius: 10,
                background: 'var(--bg-primary)',
                border: '1px solid var(--accent-secondary)',
                fontSize: 13,
              }}
            />

            <input
              type="text"
              value={photoLocation}
              onChange={(e) => setPhotoLocation(e.target.value)}
              placeholder="Lokasi foto (opsional)"
              style={{
                padding: '8px 12px',
                borderRadius: 10,
                background: 'var(--bg-primary)',
                border: '1px solid var(--accent-secondary)',
                fontSize: 13,
              }}
            />

            <textarea
              value={photoStory}
              onChange={(e) => setPhotoStory(e.target.value)}
              placeholder="Cerita di balik foto ini..."
              rows={2}
              style={{
                padding: '8px 12px',
                borderRadius: 10,
                background: 'var(--bg-primary)',
                border: '1px solid var(--accent-secondary)',
                fontSize: 13,
                resize: 'none',
              }}
            />

            <button type="submit" className="btn-primary" disabled={!previewUrl || isProcessingImg}>
              Simpan ke Amplop {photoDate.slice(0, 4)}
            </button>
          </form>
        </div>
      )}
    </section>
  );
};
