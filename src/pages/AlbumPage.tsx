import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Crop,
  Flower2,
  FolderMinus,
  FolderPlus,
  Heart,
  ImagePlus,
  Layers,
  MapPin,
  Pencil,
  RotateCw,
  Save,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import { MonthCuteIcon } from '../components/MonthCuteIcon';
import { PhotoCropEditor } from '../components/PhotoCropEditor';
import { PHOTO_MEMORIES } from '../data/memories';
import {
  deleteRemotePhoto,
  fetchRemotePhotos,
  fetchSiteState,
  uploadAndSaveRemotePhoto,
  uploadAndSaveRemotePhotoDetailed,
  upsertSiteState,
  upsertSiteStateWithStatus,
} from '../services/supabaseService';
import { MonthNote, PhotoMemory } from '../types';
import { compressImageToDataUrl } from '../utils/mediaDb';
import { formatIndonesianDate } from '../utils/time';

const CUSTOM_PHOTOS_KEY = 'ourmoments_custom_photos_v1';
const DELETED_PHOTO_IDS_KEY = 'ourmoments_deleted_photo_ids_v1';
const CUSTOM_FOLDERS_KEY = 'ourmoments_custom_folders_v1';
const HIDDEN_FOLDERS_KEY = 'ourmoments_hidden_folders_v1';
const CUSTOM_MONTHS_KEY = 'ourmoments_custom_months_v1';
const HIDDEN_MONTHS_KEY = 'ourmoments_hidden_months_v1';
const MONTH_NOTES_KEY = 'ourmoments_month_notes_v1';
const NOTE_STICKERS = ['📝', '💛', '🌸', '✨', '💌', '🧸'];

const MONTH_LABELS: Record<string, string> = {
  '01': 'Januari',
  '02': 'Februari',
  '03': 'Maret',
  '04': 'April',
  '05': 'Mei',
  '06': 'Juni',
  '07': 'Juli',
  '08': 'Agustus',
  '09': 'September',
  '10': 'Oktober',
  '11': 'November',
  '12': 'Desember',
};

function loadJsonArray<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw) as T[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return fallback;
}

function loadJsonObject<T extends object>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as T;
      }
    }
  } catch {
    // ignore
  }
  return fallback;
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
  const [customPhotos, setCustomPhotos] = useState<PhotoMemory[]>(() =>
    loadJsonArray<PhotoMemory>(CUSTOM_PHOTOS_KEY, [])
  );
  const [deletedPhotoIds, setDeletedPhotoIds] = useState<string[]>(() =>
    loadJsonArray<string>(DELETED_PHOTO_IDS_KEY, [])
  );
  const [customFolders, setCustomFolders] = useState<string[]>(() =>
    loadJsonArray<string>(CUSTOM_FOLDERS_KEY, [])
  );
  const [hiddenFolders, setHiddenFolders] = useState<string[]>(() =>
    loadJsonArray<string>(HIDDEN_FOLDERS_KEY, [])
  );
  const [customMonthsByFolder, setCustomMonthsByFolder] = useState<Record<string, string[]>>(() =>
    loadJsonObject<Record<string, string[]>>(CUSTOM_MONTHS_KEY, {})
  );
  const [hiddenMonthsByFolder, setHiddenMonthsByFolder] = useState<Record<string, string[]>>(() =>
    loadJsonObject<Record<string, string[]>>(HIDDEN_MONTHS_KEY, {})
  );

  const [stage, setStage] = useState<'years' | 'months' | 'album'>('years');
  const [openingEnvelope, setOpeningEnvelope] = useState<string | null>(null);
  const [selectedFolder, setSelectedFolder] = useState<string>('Semua');
  const [selectedMonth, setSelectedMonth] = useState<string>('Semua');
  const [layoutMode, setLayoutMode] = useState<'polaroid' | 'polaroid-love'>('polaroid');
  const [deletePhotoMode, setDeletePhotoMode] = useState(false);

  // Unified Flower Management Modal (Add/Delete Photo by Year/Month + Add/Delete Month + Add/Delete Folder)
  const [showFlowerMenu, setShowFlowerMenu] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [manageMonthTargetFolder, setManageMonthTargetFolder] = useState<string>('');
  const [newMonthCode, setNewMonthCode] = useState<string>('01');
  const [photoActionFolder, setPhotoActionFolder] = useState<string>('Semua');
  const [photoActionMonth, setPhotoActionMonth] = useState<string>('Semua');

  // Month Notes state
  const [monthNotes, setMonthNotes] = useState<MonthNote[]>(() =>
    loadJsonArray<MonthNote>(MONTH_NOTES_KEY, [])
  );
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [readingNote, setReadingNote] = useState<MonthNote | null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [noteSticker, setNoteSticker] = useState('📝');

  // Focused 3D-flippable Polaroid Modal
  const [focusedPhoto, setFocusedPhoto] = useState<PhotoMemory | null>(null);
  const [isModalFlipped, setIsModalFlipped] = useState(false);

  // Upload & Edit/Crop photo modal state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [editingPhotoId, setEditingPhotoId] = useState<string | null>(null);
  const [rawImageUrl, setRawImageUrl] = useState<string>('');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isCropping, setIsCropping] = useState(false);
  const [photoDate, setPhotoDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [photoFolder, setPhotoFolder] = useState<string>('');
  const [photoLabel, setPhotoLabel] = useState('');
  const [photoLocation, setPhotoLocation] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoStory, setPhotoStory] = useState('');
  const [isProcessingImg, setIsProcessingImg] = useState(false);
  const [isSavingCloud, setIsSavingCloud] = useState(false);
  const [cloudSaveStatus, setCloudSaveStatus] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const albumMetaHydratedRef = useRef(false);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_PHOTOS_KEY, JSON.stringify(customPhotos));
    } catch {
      // ignore
    }
  }, [customPhotos]);

  useEffect(() => {
    try {
      localStorage.setItem(DELETED_PHOTO_IDS_KEY, JSON.stringify(deletedPhotoIds));
    } catch {
      // ignore
    }
  }, [deletedPhotoIds]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_FOLDERS_KEY, JSON.stringify(customFolders));
    } catch {
      // ignore
    }
  }, [customFolders]);

  useEffect(() => {
    try {
      localStorage.setItem(HIDDEN_FOLDERS_KEY, JSON.stringify(hiddenFolders));
    } catch {
      // ignore
    }
  }, [hiddenFolders]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_MONTHS_KEY, JSON.stringify(customMonthsByFolder));
    } catch {
      // ignore
    }
  }, [customMonthsByFolder]);

  useEffect(() => {
    try {
      localStorage.setItem(HIDDEN_MONTHS_KEY, JSON.stringify(hiddenMonthsByFolder));
    } catch {
      // ignore
    }
  }, [hiddenMonthsByFolder]);

  useEffect(() => {
    try {
      localStorage.setItem(MONTH_NOTES_KEY, JSON.stringify(monthNotes));
    } catch {
      // ignore
    }
  }, [monthNotes]);

  // Sync custom uploaded photos and album metadata (folders, months, deletions, notes) from Supabase on mount
  useEffect(() => {
    let active = true;
    interface RemoteAlbumMeta {
      customFolders?: string[];
      hiddenFolders?: string[];
      customMonthsByFolder?: Record<string, string[]>;
      hiddenMonthsByFolder?: Record<string, string[]>;
      deletedPhotoIds?: string[];
      monthNotes?: MonthNote[];
    }

    const hydrateAlbumFromCloud = async () => {
      const [remotePhotos, remoteMeta] = await Promise.all([
        fetchRemotePhotos(),
        fetchSiteState<RemoteAlbumMeta>('album_meta'),
      ]);

      if (!active) return;

      if (remotePhotos !== null) {
        if (remotePhotos.length > 0) {
          setCustomPhotos((prev) => {
            const remoteIds = new Set(remotePhotos.map((r) => r.id));
            const localUnsynced = prev.filter((p) => !remoteIds.has(p.id) && p.imageUrl?.startsWith('data:'));
            return [...remotePhotos, ...localUnsynced];
          });
        }
      }

      if (remoteMeta) {
        if (Array.isArray(remoteMeta.customFolders)) setCustomFolders(remoteMeta.customFolders);
        if (Array.isArray(remoteMeta.hiddenFolders)) setHiddenFolders(remoteMeta.hiddenFolders);
        if (remoteMeta.customMonthsByFolder) setCustomMonthsByFolder(remoteMeta.customMonthsByFolder);
        if (remoteMeta.hiddenMonthsByFolder) setHiddenMonthsByFolder(remoteMeta.hiddenMonthsByFolder);
        if (Array.isArray(remoteMeta.deletedPhotoIds)) setDeletedPhotoIds(remoteMeta.deletedPhotoIds);
        if (Array.isArray(remoteMeta.monthNotes)) setMonthNotes(remoteMeta.monthNotes);
      } else {
        // First time cloud state is empty: seed current local metadata up to Supabase
        void upsertSiteState('album_meta', {
          customFolders,
          hiddenFolders,
          customMonthsByFolder,
          hiddenMonthsByFolder,
          deletedPhotoIds,
          monthNotes,
        });
      }

      albumMetaHydratedRef.current = true;
    };

    void hydrateAlbumFromCloud();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void hydrateAlbumFromCloud();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      active = false;
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Push album_meta changes to Supabase whenever folders, months, deletions, or notes change
  useEffect(() => {
    if (!albumMetaHydratedRef.current) return;
    void upsertSiteState('album_meta', {
      customFolders,
      hiddenFolders,
      customMonthsByFolder,
      hiddenMonthsByFolder,
      deletedPhotoIds,
      monthNotes,
    });
  }, [
    customFolders,
    hiddenFolders,
    customMonthsByFolder,
    hiddenMonthsByFolder,
    deletedPhotoIds,
    monthNotes,
  ]);

  const allPhotos = useMemo(() => {
    const deletedSet = new Set(deletedPhotoIds);
    return [...PHOTO_MEMORIES, ...customPhotos]
      .filter((p) => !deletedSet.has(p.id))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [customPhotos, deletedPhotoIds]);

  const folderOptions = useMemo(() => {
    const hiddenSet = new Set(hiddenFolders);
    const derivedFolders = allPhotos.map((p) => p.folder || p.date.slice(0, 4));
    const unique = Array.from(new Set([...derivedFolders, ...customFolders]))
      .filter((f) => f && !hiddenSet.has(f))
      .sort();
    return ['Semua', ...unique];
  }, [allPhotos, customFolders, hiddenFolders]);

  const folderPhotos = useMemo(() => {
    if (selectedFolder === 'Semua') return allPhotos;
    return allPhotos.filter((p) => (p.folder || p.date.slice(0, 4)) === selectedFolder);
  }, [allPhotos, selectedFolder]);

  const monthOptions = useMemo(() => {
    const derived = folderPhotos.map((p) => p.date.slice(5, 7));
    const customForFolder = customMonthsByFolder[selectedFolder] ?? [];
    const hiddenSet = new Set(hiddenMonthsByFolder[selectedFolder] ?? []);
    const months = Array.from(new Set([...derived, ...customForFolder]))
      .filter((m) => !hiddenSet.has(m))
      .sort();
    return ['Semua', ...months];
  }, [folderPhotos, selectedFolder, customMonthsByFolder, hiddenMonthsByFolder]);

  const activeManageFolder =
    manageMonthTargetFolder ||
    (selectedFolder !== 'Semua' ? selectedFolder : folderOptions.find((f) => f !== 'Semua') ?? '');

  const monthsForManageFolder = useMemo(() => {
    if (!activeManageFolder) return [];
    const derived = allPhotos
      .filter((p) => (p.folder || p.date.slice(0, 4)) === activeManageFolder)
      .map((p) => p.date.slice(5, 7));
    const custom = customMonthsByFolder[activeManageFolder] ?? [];
    const hidden = new Set(hiddenMonthsByFolder[activeManageFolder] ?? []);
    return Array.from(new Set([...derived, ...custom]))
      .filter((m) => !hidden.has(m))
      .sort();
  }, [allPhotos, activeManageFolder, customMonthsByFolder, hiddenMonthsByFolder]);

  const handleAddMonth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeManageFolder) return;
    setHiddenMonthsByFolder((prev) => ({
      ...prev,
      [activeManageFolder]: (prev[activeManageFolder] ?? []).filter((m) => m !== newMonthCode),
    }));
    setCustomMonthsByFolder((prev) => {
      const existing = prev[activeManageFolder] ?? [];
      if (existing.includes(newMonthCode)) return prev;
      return { ...prev, [activeManageFolder]: [...existing, newMonthCode] };
    });
  };

  const handleDeleteMonth = (folder: string, mCode: string) => {
    setCustomMonthsByFolder((prev) => ({
      ...prev,
      [folder]: (prev[folder] ?? []).filter((m) => m !== mCode),
    }));
    setHiddenMonthsByFolder((prev) => {
      const existing = prev[folder] ?? [];
      if (existing.includes(mCode)) return prev;
      return { ...prev, [folder]: [...existing, mCode] };
    });
    if (selectedFolder === folder && selectedMonth === mCode) {
      setSelectedMonth('Semua');
      if (stage === 'album') setStage('months');
    }
  };

  const photosMatchingActionFilter = useMemo(() => {
    return allPhotos.filter((p) => {
      const f = p.folder || p.date.slice(0, 4);
      const m = p.date.slice(5, 7);
      const matchFolder = photoActionFolder === 'Semua' || f === photoActionFolder;
      const matchMonth = photoActionMonth === 'Semua' || m === photoActionMonth;
      return matchFolder && matchMonth;
    });
  }, [allPhotos, photoActionFolder, photoActionMonth]);

  const openUploadForTarget = (folderTarget: string, monthTarget: string) => {
    const yr = /^\d{4}$/.test(folderTarget)
      ? folderTarget
      : new Date().toISOString().slice(0, 4);
    const mo =
      monthTarget !== 'Semua' ? monthTarget : new Date().toISOString().slice(5, 7);
    setPhotoFolder(folderTarget === 'Semua' ? '' : folderTarget);
    setPhotoDate(`${yr}-${mo}-01`);
    setShowUploadModal(true);
  };

  const openUploadForCurrentContext = () => {
    openUploadForTarget(selectedFolder, selectedMonth);
  };

  const notesForCurrentMonth = useMemo(() => {
    return monthNotes.filter(
      (n) => n.folder === selectedFolder && n.month === selectedMonth
    );
  }, [monthNotes, selectedFolder, selectedMonth]);

  const handleAddMonthNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    const newNote: MonthNote = {
      id: `note-${Date.now()}`,
      folder: selectedFolder,
      month: selectedMonth,
      sticker: noteSticker,
      content: noteInput.trim(),
      createdAt: new Date().toISOString(),
    };
    setMonthNotes((prev) => [newNote, ...prev]);
    setNoteInput('');
  };

  const handleDeleteMonthNote = (id: string) => {
    setMonthNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const filteredPhotos = useMemo(() => {
    if (selectedMonth === 'Semua') return folderPhotos;
    return folderPhotos.filter((p) => p.date.slice(5, 7) === selectedMonth);
  }, [folderPhotos, selectedMonth]);

  const handleSaveAlbumToCloud = async () => {
    if (isSavingCloud) return;
    setIsSavingCloud(true);
    setCloudSaveStatus(null);
    try {
      // 1. Upload any local-only dataURL photos to Supabase Storage & DB
      const updatedList: PhotoMemory[] = [];
      let uploadErr: string | undefined;
      for (const p of customPhotos) {
        if (p.imageUrl && p.imageUrl.startsWith('data:')) {
          const { photo: uploaded, error } = await uploadAndSaveRemotePhotoDetailed(p.id, p.imageUrl, {
            date: p.date,
            folder: p.folder,
            label: p.label,
            location: p.location,
            caption: p.caption,
            story: p.story,
          });
          if (error) uploadErr = error;
          updatedList.push(uploaded ? { ...uploaded, folder: p.folder } : p);
        } else {
          updatedList.push(p);
        }
      }
      setCustomPhotos(updatedList);

      // 2. Save album_meta (folders, months, deletions, notes)
      const res = await upsertSiteStateWithStatus('album_meta', {
        customFolders,
        hiddenFolders,
        customMonthsByFolder,
        hiddenMonthsByFolder,
        deletedPhotoIds,
        monthNotes,
      });
      if (uploadErr) {
        setCloudSaveStatus(`Gagal upload foto (${uploadErr})`);
      } else {
        setCloudSaveStatus(res.message);
      }
      window.setTimeout(() => setCloudSaveStatus(null), 5000);
    } finally {
      setIsSavingCloud(false);
    }
  };

  const handleOpenYearEnvelope = (folder: string) => {
    setOpeningEnvelope(folder);
    window.setTimeout(() => {
      setSelectedFolder(folder);
      setSelectedMonth('Semua');
      setOpeningEnvelope(null);
      if (folder === 'Semua') {
        setStage('album');
      } else {
        setStage('months');
      }
    }, 320);
  };

  const handleOpenMonthEnvelope = (monthCode: string) => {
    setOpeningEnvelope(`m-${monthCode}`);
    window.setTimeout(() => {
      setSelectedMonth(monthCode);
      setOpeningEnvelope(null);
      setStage('album');
    }, 320);
  };

  const handleAddFolder = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newFolderName.trim();
    if (!cleaned || cleaned === 'Semua') return;
    setHiddenFolders((prev) => prev.filter((f) => f !== cleaned));
    setCustomFolders((prev) => (prev.includes(cleaned) ? prev : [...prev, cleaned]));
    setNewFolderName('');
    setSelectedFolder(cleaned);
  };

  const handleDeleteFolder = (folder: string) => {
    if (folder === 'Semua') return;
    setCustomFolders((prev) => prev.filter((f) => f !== folder));
    setHiddenFolders((prev) => (prev.includes(folder) ? prev : [...prev, folder]));
    if (selectedFolder === folder) {
      setSelectedFolder('Semua');
      setSelectedMonth('Semua');
      setStage('years');
    }
  };

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsProcessingImg(true);
    try {
      const compressed = await compressImageToDataUrl(file, 1400, 0.9);
      setRawImageUrl(compressed);
      setPreviewUrl(compressed);
      setIsCropping(true);
    } finally {
      setIsProcessingImg(false);
      e.target.value = '';
    }
  };

  const openEditPhoto = (photo: PhotoMemory) => {
    setFocusedPhoto(null);
    setEditingPhotoId(photo.id);
    setRawImageUrl(photo.imageUrl ?? '');
    setPreviewUrl(photo.imageUrl ?? '');
    setIsCropping(false);
    setPhotoDate(photo.date);
    setPhotoFolder(photo.folder ?? photo.date.slice(0, 4));
    setPhotoLabel(photo.label);
    setPhotoLocation(photo.location);
    setPhotoCaption(photo.caption);
    setPhotoStory(photo.story);
    setShowUploadModal(true);
  };

  const closeUploadModal = () => {
    setShowUploadModal(false);
    setEditingPhotoId(null);
    setRawImageUrl('');
    setPreviewUrl('');
    setIsCropping(false);
    setPhotoFolder('');
    setPhotoLabel('');
    setPhotoLocation('');
    setPhotoCaption('');
    setPhotoStory('');
  };

  const handleSavePhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!previewUrl && !editingPhotoId) || !photoCaption.trim()) return;

    const targetFolder = photoFolder.trim() || photoDate.slice(0, 4);
    const meta = {
      date: photoDate,
      folder: targetFolder,
      label: photoLabel.trim() || targetFolder,
      location: photoLocation.trim() || 'Ruang Kita',
      caption: photoCaption.trim(),
      story: photoStory.trim() || photoCaption.trim(),
    };

    if (editingPhotoId) {
      const existing = allPhotos.find((p) => p.id === editingPhotoId);
      const isCustomExisting = customPhotos.some((p) => p.id === editingPhotoId);
      const finalImage = previewUrl || existing?.imageUrl;

      let updatedPhoto: PhotoMemory = {
        id: editingPhotoId,
        ...meta,
        scene: existing?.scene ?? 'sunset-walk',
        imageUrl: finalImage,
        isCustom: true,
      };

      if (previewUrl && previewUrl.startsWith('data:')) {
        const remoteSaved = await uploadAndSaveRemotePhoto(editingPhotoId, previewUrl, meta);
        if (remoteSaved) {
          updatedPhoto = { ...remoteSaved, folder: targetFolder };
        }
      }

      if (isCustomExisting) {
        setCustomPhotos((prev) => prev.map((p) => (p.id === editingPhotoId ? updatedPhoto : p)));
      } else {
        setDeletedPhotoIds((prev) => (prev.includes(editingPhotoId) ? prev : [...prev, editingPhotoId]));
        setCustomPhotos((prev) => [...prev, { ...updatedPhoto, id: `custom-photo-${Date.now()}` }]);
      }
    } else {
      const id = `custom-photo-${Date.now()}`;
      const remoteSaved = await uploadAndSaveRemotePhoto(id, previewUrl, meta);
      const newPhoto: PhotoMemory = remoteSaved
        ? { ...remoteSaved, folder: targetFolder }
        : {
            id,
            ...meta,
            scene: 'sunset-walk',
            imageUrl: previewUrl,
            isCustom: true,
          };
      setCustomPhotos((prev) => [...prev, newPhoto]);
    }

    setHiddenFolders((prev) => prev.filter((f) => f !== targetFolder));
    const newMo = photoDate.slice(5, 7);
    setHiddenMonthsByFolder((prev) => ({
      ...prev,
      [targetFolder]: (prev[targetFolder] ?? []).filter((m) => m !== newMo),
    }));
    setSelectedFolder(targetFolder);
    setSelectedMonth(newMo);
    setStage('album');
    closeUploadModal();
  };

  const handleDeletePhoto = (id: string) => {
    setCustomPhotos((prev) => prev.filter((p) => p.id !== id));
    setDeletedPhotoIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    void deleteRemotePhoto(id);
    if (focusedPhoto?.id === id) {
      setFocusedPhoto(null);
      setIsModalFlipped(false);
    }
  };

  // Compute heart-shaped coordinates for Polaroid Love layout
  const heartPolaroidNodes = useMemo(() => {
    const n = filteredPhotos.length;
    if (n === 0) return [];
    if (n === 1) {
      return [{ photo: filteredPhotos[0], x: 50, y: 48, tilt: -2, size: 150 }];
    }

    const isNarrowMobile = typeof window !== 'undefined' && window.innerWidth < 520;
    const spreadX = isNarrowMobile ? 31 : 37;
    const spreadY = isNarrowMobile ? 32 : 35;

    const getHeartPoint = (t: number, scale = 1) => {
      const rawX = 16 * Math.pow(Math.sin(t), 3);
      const rawY = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      const x = 50 + (rawX / 16) * spreadX * scale;
      const y = 47 + ((rawY - 2) / 15) * spreadY * scale;
      return { x, y };
    };

    const outerCount = Math.min(n, 10);
    const innerCount = Math.max(0, n - 10);
    const nodes: { photo: PhotoMemory; x: number; y: number; tilt: number; size: number }[] = [];

    for (let i = 0; i < outerCount; i++) {
      const t = (i / outerCount) * Math.PI * 2;
      const { x, y } = getHeartPoint(t, 1);
      nodes.push({
        photo: filteredPhotos[i],
        x,
        y,
        tilt: i % 2 === 0 ? -4 : 4,
        size: isNarrowMobile ? (outerCount <= 6 ? 76 : 62) : outerCount <= 6 ? 104 : 86,
      });
    }

    for (let j = 0; j < innerCount; j++) {
      const t = (j / innerCount) * Math.PI * 2 + 0.3;
      const { x, y } = getHeartPoint(t, 0.52);
      nodes.push({
        photo: filteredPhotos[outerCount + j],
        x,
        y,
        tilt: j % 2 === 0 ? 3 : -3,
        size: 74,
      });
    }

    return nodes;
  }, [filteredPhotos]);

  const openPhotoModal = (photo: PhotoMemory) => {
    if (deletePhotoMode) {
      handleDeletePhoto(photo.id);
      return;
    }
    setFocusedPhoto(photo);
    setIsModalFlipped(false);
  };

  return (
    <section
      className="layer-page page-enter"
      aria-label="Album kenangan interaktif"
      style={{ gap: 8, justifyContent: 'flex-start' }}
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
          {stage !== 'years' && (
            <button
              type="button"
              onClick={() => {
                setDeletePhotoMode(false);
                if (stage === 'album' && selectedFolder !== 'Semua') {
                  setStage('months');
                } else {
                  setStage('years');
                }
              }}
              className="btn-soft"
              style={{ padding: '6px 10px', fontSize: 11.5 }}
              title="Kembali"
            >
              <ArrowLeft size={13} />
              <span>{stage === 'album' && selectedFolder !== 'Semua' ? 'Bulan' : 'Tahun'}</span>
            </button>
          )}
          <h2 className="font-display" style={{ fontSize: 'clamp(19px, 3vw, 24px)' }}>
            {stage === 'years'
              ? 'Pilih Amplop Tahun'
              : stage === 'months'
              ? `Bulan di ${selectedFolder}`
              : `${selectedFolder}${
                  selectedMonth !== 'Semua'
                    ? ` › ${MONTH_LABELS[selectedMonth] ?? selectedMonth}`
                    : ''
                }`}
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {stage === 'album' && (
            <>
              <button
                type="button"
                onClick={() => setShowNotesModal(true)}
                className="btn-soft"
                style={{ padding: '6px 11px', fontSize: 11.5 }}
                title="Notes untuk bulan ini"
              >
                <StickyNote size={13} />
                <span>Notes</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLayoutMode((m) => (m === 'polaroid' ? 'polaroid-love' : 'polaroid'))
                }
                className="btn-soft"
                style={{ padding: '6px 11px', fontSize: 11.5 }}
                title="Ubah gaya tampilan album"
              >
                {layoutMode === 'polaroid' ? (
                  <>
                    <Heart size={13} />
                    <span>Polaroid Love</span>
                  </>
                ) : (
                  <>
                    <Layers size={13} />
                    <span>Tempelan Polaroid</span>
                  </>
                )}
              </button>
            </>
          )}

          {/* Explicit Save to Cloud Button (Icon Only) */}
          <button
            type="button"
            onClick={() => void handleSaveAlbumToCloud()}
            disabled={isSavingCloud}
            className="btn-soft"
            style={{
              padding: '7px 10px',
              opacity: isSavingCloud ? 0.65 : 1,
            }}
            aria-label="Simpan perubahan ke Cloud"
            title="Simpan ke Cloud agar selaras di HP & Laptop"
          >
            <Save size={15} />
          </button>

          {/* Single Flower Button for Add/Delete Photo & Add/Delete Folder */}
          <button
            type="button"
            onClick={() => {
              setPhotoActionFolder(selectedFolder);
              setPhotoActionMonth(selectedMonth);
              setShowFlowerMenu(true);
            }}
            className="btn-primary"
            style={{ padding: '6px 12px', fontSize: 11.5 }}
            title="Tambah/hapus foto & tambah/hapus folder"
            aria-label="Menu bunga kelola foto dan folder"
          >
            <Flower2 size={14} />
            <span>Kelola</span>
          </button>
        </div>
      </div>

      {cloudSaveStatus && (
        <div
          style={{
            width: '100%',
            padding: '7px 12px',
            borderRadius: 12,
            background: cloudSaveStatus.startsWith('Gagal')
              ? 'color-mix(in srgb, var(--status-locked) 15%, var(--surface-card))'
              : 'color-mix(in srgb, var(--status-unlocked) 18%, var(--surface-card))',
            color: cloudSaveStatus.startsWith('Gagal')
              ? 'var(--status-locked)'
              : 'var(--status-unlocked)',
            fontSize: 12,
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          {cloudSaveStatus}
        </div>
      )}

      {deletePhotoMode && stage === 'album' && (
        <div
          style={{
            width: '100%',
            padding: '6px 12px',
            borderRadius: 12,
            background: 'color-mix(in srgb, var(--status-locked) 15%, var(--surface-card))',
            border: '1px dashed var(--status-locked)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--status-locked)',
          }}
        >
          <span>Mode Hapus Aktif — ketuk foto mana saja untuk menghapusnya.</span>
          <button
            type="button"
            onClick={() => setDeletePhotoMode(false)}
            style={{ textDecoration: 'underline', fontWeight: 700 }}
          >
            Selesai
          </button>
        </div>
      )}

      {/* STAGE 1: Year / Folder Love Envelopes */}
      {stage === 'years' ? (
        <div
          style={{
            width: '100%',
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(168px, 1fr))',
            gap: 18,
            alignContent: 'center',
            padding: '14px 8px',
          }}
        >
          {folderOptions.map((folder) => {
            const isOpening = openingEnvelope === folder;
            return (
              <button
                key={folder}
                type="button"
                onClick={() => handleOpenYearEnvelope(folder)}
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
                <svg width="86" height="72" viewBox="0 0 92 78" fill="none" aria-hidden="true">
                  <path
                    d="M46 72 C46 72 10 50 10 26 C10 14 19 6 30 6 C38 6 43.5 11 46 16 C48.5 11 54 6 62 6 C73 6 82 14 82 26 C82 50 46 72 46 72 Z"
                    fill="var(--bg-primary)"
                    stroke="var(--accent-primary)"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d={isOpening ? 'M14 24 L46 6 L78 24' : 'M14 24 L46 48 L78 24'}
                    fill="color-mix(in srgb, var(--accent-secondary) 48%, var(--surface-card))"
                    stroke="var(--accent-primary)"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M46 53 C46 53 38 47.5 38 42.5 C38 39.8 40 38 42.5 38 C44.2 38 45.4 39 46 40.2 C46.6 39 47.8 38 49.5 38 C52 38 54 39.8 54 42.5 C54 47.5 46 53 46 53 Z"
                    fill="var(--accent-primary)"
                  />
                </svg>

                <span className="font-display" style={{ fontSize: 18, color: 'var(--text-primary)' }}>
                  {folder}
                </span>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Ketuk untuk buka
                </span>
              </button>
            );
          })}
        </div>
      ) : stage === 'months' ? (
        /* STAGE 2: Month Love Envelopes inside Selected Year/Folder */
        <div
          style={{
            width: '100%',
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(168px, 1fr))',
            gap: 18,
            alignContent: 'center',
            padding: '14px 8px',
          }}
        >
          {monthOptions.map((mCode, idx) => {
            const isOpening = openingEnvelope === `m-${mCode}`;
            const label = mCode === 'Semua' ? 'Semua Bulan' : MONTH_LABELS[mCode] ?? mCode;
            const cardRadiusOptions = [
              '28px 28px 18px 18px',
              '18px 34px 18px 34px',
              '34px 18px 34px 18px',
              '26px',
            ];
            const cardRadius = cardRadiusOptions[idx % cardRadiusOptions.length];
            const tilt = idx % 2 === 0 ? -2 : 2;
            return (
              <button
                key={mCode}
                type="button"
                onClick={() => handleOpenMonthEnvelope(mCode)}
                className="keepsake-card"
                style={{
                  position: 'relative',
                  padding: '20px 12px 14px',
                  borderRadius: cardRadius,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                  transform: isOpening
                    ? 'scale(1.07) translateY(-4px) rotate(0deg)'
                    : `rotate(${tilt}deg)`,
                  transition: 'transform 260ms var(--ease-spring)',
                }}
              >
                <div className="washi-tape" style={{ width: 52, height: 15, top: -7 }} />
                <MonthCuteIcon monthCode={mCode} />

                <span className="font-display" style={{ fontSize: 16.5, color: 'var(--text-primary)' }}>
                  {label}
                </span>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Buka kenangan
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        /* STAGE 3: Opened Month Album */
        <>
          {/* Quick Month Switcher Pills (no numbers in parentheses) */}
          <div className="h-strip" style={{ width: '100%', padding: '2px 0' }}>
            {(selectedFolder === 'Semua' ? folderOptions : monthOptions).map((item) => {
              const isAllMode = selectedFolder === 'Semua';
              const active = isAllMode ? selectedFolder === item : selectedMonth === item;
              const label = isAllMode
                ? item
                : item === 'Semua'
                ? 'Semua Bulan'
                : MONTH_LABELS[item] ?? item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    if (isAllMode) {
                      setSelectedFolder(item);
                      setSelectedMonth('Semua');
                    } else {
                      setSelectedMonth(item);
                    }
                  }}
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
                  {label}
                </button>
              );
            })}
          </div>

          {/* Scrollable Month Content: Aesthetic Readable Notes + Photos */}
          <div
            style={{
              width: '100%',
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              overflowX: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              padding: '6px 8px 16px',
            }}
          >
            {/* Aesthetic Sticky-Note Cards (Fully Readable, Not a Sidebar/Strip) */}
            {notesForCurrentMonth.length > 0 && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
                  gap: 14,
                  paddingTop: 8,
                }}
              >
                {notesForCurrentMonth.map((note, idx) => (
                  <div
                    key={note.id}
                    className="keepsake-card"
                    style={{
                      position: 'relative',
                      padding: '18px 16px 14px',
                      borderRadius: 16,
                      background:
                        'color-mix(in srgb, var(--accent-secondary) 14%, var(--surface-card))',
                      transform: `rotate(${idx % 2 === 0 ? -1.1 : 1.1}deg)`,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    <div className="washi-tape" style={{ width: 60, height: 16, top: -8 }} />

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span className="stamp-badge" style={{ fontSize: 11 }}>
                        <span>{note.sticker}</span>
                        <span>{formatIndonesianDate(note.createdAt)}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteMonthNote(note.id)}
                        aria-label="Hapus note"
                        title="Hapus note"
                        style={{
                          color: 'var(--status-locked)',
                          display: 'inline-flex',
                          padding: 3,
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setReadingNote(note)}
                      style={{ textAlign: 'left', width: '100%' }}
                    >
                      <p
                        className="font-handwriting"
                        style={{
                          fontSize: 19.5,
                          lineHeight: 1.38,
                          color: 'var(--text-primary)',
                          whiteSpace: 'pre-wrap',
                          wordBreak: 'break-word',
                        }}
                      >
                        {note.content}
                      </p>
                    </button>
                  </div>
                ))}
              </div>
            )}

          {filteredPhotos.length === 0 ? (
            <div
              className="keepsake-card"
              style={{
                margin: 'auto',
                padding: 24,
                textAlign: 'center',
                maxWidth: 320,
              }}
            >
              <p className="font-handwriting" style={{ fontSize: 22 }}>
                Folder ini belum ada fotonya~
              </p>
              <button
                type="button"
                onClick={openUploadForCurrentContext}
                className="btn-primary"
                style={{ marginTop: 12, fontSize: 12.5 }}
              >
                <ImagePlus size={14} /> Tambah Foto Pertama
              </button>
            </div>
          ) : layoutMode === 'polaroid' ? (
            /* Left-Right Alternating Taped Polaroid Wall */
            <div
              style={{
                position: 'relative',
                width: '100%',
                padding: '14px 8px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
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
                  <div
                    key={photo.id}
                    className="keepsake-card"
                    style={{
                      position: 'relative',
                      alignSelf: align,
                      width: isSingle ? 'min(340px, 80%)' : 'min(330px, 68%)',
                      padding: '12px 12px 14px',
                      borderRadius: 15,
                      transform: `rotate(${tilt}deg)`,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 7,
                      zIndex: 2,
                      borderColor: deletePhotoMode ? 'var(--status-locked)' : undefined,
                    }}
                  >
                    <div className="washi-tape" style={{ width: 64, height: 18, top: -9 }} />

                    {/* Direct Delete Photo Button */}
                    <button
                      type="button"
                      onClick={() => handleDeletePhoto(photo.id)}
                      aria-label={`Hapus foto ${photo.caption}`}
                      title="Hapus foto"
                      style={{
                        position: 'absolute',
                        top: 6,
                        right: 6,
                        zIndex: 5,
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: 'color-mix(in srgb, var(--surface-card) 92%, transparent)',
                        color: 'var(--status-locked)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.16)',
                      }}
                    >
                      <Trash2 size={12} />
                    </button>

                    <button
                      type="button"
                      onClick={() => openPhotoModal(photo)}
                      style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 7 }}
                    >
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
                          {deletePhotoMode ? 'Ketuk untuk hapus' : 'Ketuk untuk balik & baca cerita'}
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Polaroid Photos Lined Up in Heart / Love Shape */
            <div
              style={{
                position: 'relative',
                width: '100%',
                minHeight: 'min(440px, 56dvh)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: 'min(520px, 96vw)',
                  height: 'min(450px, 60dvh)',
                }}
              >
                {/* Dashed Heart Guide Line */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: '8% 10%',
                    width: '80%',
                    height: '84%',
                    pointerEvents: 'none',
                    opacity: 0.35,
                  }}
                >
                  <path
                    d="M50 88 C50 88 10 62 10 32 C10 17 22 8 34 8 C43 8 47 13 50 19 C53 13 57 8 66 8 C78 8 90 17 90 32 C90 62 50 88 50 88 Z"
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeWidth="1.2"
                    strokeDasharray="2.5 2.5"
                  />
                </svg>

                {heartPolaroidNodes.map(({ photo, x, y, tilt, size }) => (
                  <div
                    key={photo.id}
                    className="keepsake-card"
                    style={{
                      position: 'absolute',
                      left: `${x}%`,
                      top: `${y}%`,
                      width: size,
                      padding: '5px 5px 7px',
                      borderRadius: 10,
                      transform: `translate(-50%, -50%) rotate(${tilt}deg)`,
                      zIndex: 3,
                      borderColor: deletePhotoMode ? 'var(--status-locked)' : undefined,
                      boxShadow: '0 8px 18px rgba(0,0,0,0.14)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleDeletePhoto(photo.id)}
                      aria-label={`Hapus foto ${photo.caption}`}
                      title="Hapus foto"
                      style={{
                        position: 'absolute',
                        top: -6,
                        right: -6,
                        zIndex: 6,
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: 'var(--surface-card)',
                        border: '1px solid var(--accent-secondary)',
                        color: 'var(--status-locked)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Trash2 size={10} />
                    </button>

                    <button
                      type="button"
                      onClick={() => openPhotoModal(photo)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                        textAlign: 'center',
                      }}
                    >
                      <div
                        style={{
                          width: '100%',
                          aspectRatio: '1 / 1',
                          borderRadius: 6,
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

                      <div
                        className="font-handwriting"
                        style={{
                          fontSize: 12.5,
                          lineHeight: 1.05,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {photo.caption}
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          </div>
        </>
      )}

      {/* Unified Flower Management Modal (Tambah/Hapus Foto + Tambah/Hapus Folder) */}
      {showFlowerMenu && (
        <div
          className="layer-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Kelola foto dan folder album"
          onClick={() => setShowFlowerMenu(false)}
        >
          <div
            className="keepsake-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 440,
              maxHeight: '84dvh',
              overflowY: 'auto',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <Flower2 size={18} style={{ color: 'var(--accent-primary)' }} />
                <h3 className="font-display" style={{ fontSize: 19 }}>
                  Kelola Foto &amp; Folder
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowFlowerMenu(false)}
                aria-label="Tutup menu kelola"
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

            {/* Section 1: Tambah & Hapus Foto berdasarkan Folder Tahun atau Bulan */}
            <div
              style={{
                padding: 12,
                borderRadius: 14,
                background: 'var(--bg-primary)',
                border: '1px solid color-mix(in srgb, var(--accent-secondary) 55%, transparent)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ fontSize: 12.5, fontWeight: 700 }}>
                Tambah &amp; Hapus Foto (Pilih Tahun / Bulan)
              </div>

              {/* Filter Folder Tahun & Bulan */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                <select
                  value={photoActionFolder}
                  onChange={(e) => setPhotoActionFolder(e.target.value)}
                  aria-label="Pilih folder atau tahun foto"
                  style={{
                    padding: '7px 9px',
                    borderRadius: 10,
                    background: 'var(--surface-card)',
                    border: '1px solid var(--accent-secondary)',
                    fontSize: 12,
                  }}
                >
                  {folderOptions.map((f) => (
                    <option key={f} value={f}>
                      {f === 'Semua' ? 'Semua Tahun/Folder' : f}
                    </option>
                  ))}
                </select>

                <select
                  value={photoActionMonth}
                  onChange={(e) => setPhotoActionMonth(e.target.value)}
                  aria-label="Pilih bulan foto"
                  style={{
                    padding: '7px 9px',
                    borderRadius: 10,
                    background: 'var(--surface-card)',
                    border: '1px solid var(--accent-secondary)',
                    fontSize: 12,
                  }}
                >
                  <option value="Semua">Semua Bulan</option>
                  {Object.entries(MONTH_LABELS).map(([code, name]) => (
                    <option key={code} value={code}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowFlowerMenu(false);
                    openUploadForTarget(photoActionFolder, photoActionMonth);
                  }}
                  className="btn-primary"
                  style={{ fontSize: 12.5, padding: '9px 12px' }}
                >
                  <ImagePlus size={14} />
                  <span>Tambah Foto</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowFlowerMenu(false);
                    setSelectedFolder(photoActionFolder);
                    setSelectedMonth(photoActionMonth);
                    setStage('album');
                    setDeletePhotoMode((m) => !m);
                  }}
                  className="btn-soft"
                  style={{
                    fontSize: 12.5,
                    padding: '9px 12px',
                    color: 'var(--status-locked)',
                    borderColor: 'var(--status-locked)',
                  }}
                >
                  <Trash2 size={14} />
                  <span>{deletePhotoMode ? 'Matikan Mode Hapus' : 'Mode Hapus di Album'}</span>
                </button>
              </div>

              {/* Direct Delete List for Chosen Folder/Year & Month */}
              <div
                style={{
                  maxHeight: 150,
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  paddingTop: 2,
                }}
              >
                {photosMatchingActionFilter.length === 0 ? (
                  <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', textAlign: 'center', padding: 6 }}>
                    Belum ada foto pada pilihan ini.
                  </div>
                ) : (
                  photosMatchingActionFilter.map((p) => (
                    <div
                      key={p.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        padding: '5px 8px',
                        borderRadius: 10,
                        background: 'var(--surface-card)',
                        border: '1px solid color-mix(in srgb, var(--accent-secondary) 55%, transparent)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                        <div style={{ width: 32, height: 26, borderRadius: 6, overflow: 'hidden', flexShrink: 0 }}>
                          {p.imageUrl ? (
                            <img src={p.imageUrl} alt={p.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          ) : (
                            <PolaroidArtwork scene={p.scene} />
                          )}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div
                            style={{
                              fontSize: 11.5,
                              fontWeight: 600,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {p.caption}
                          </div>
                          <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>
                            {formatIndonesianDate(p.date)}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeletePhoto(p.id)}
                        aria-label={`Hapus foto ${p.caption}`}
                        style={{
                          padding: '4px 8px',
                          borderRadius: 8,
                          background: 'color-mix(in srgb, var(--status-locked) 14%, transparent)',
                          color: 'var(--status-locked)',
                          fontSize: 11,
                          fontWeight: 600,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          flexShrink: 0,
                        }}
                      >
                        <Trash2 size={11} /> Hapus
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Section 2: Tambah & Hapus Bulan */}
            <div
              style={{
                padding: 12,
                borderRadius: 14,
                background: 'var(--bg-primary)',
                border: '1px solid color-mix(in srgb, var(--accent-secondary) 55%, transparent)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ fontSize: 12.5, fontWeight: 700 }}>Kelola Bulan</div>
              <form onSubmit={handleAddMonth} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <select
                  value={activeManageFolder}
                  onChange={(e) => setManageMonthTargetFolder(e.target.value)}
                  aria-label="Pilih folder untuk bulan"
                  style={{
                    flex: '1 1 110px',
                    padding: '7px 9px',
                    borderRadius: 10,
                    background: 'var(--surface-card)',
                    border: '1px solid var(--accent-secondary)',
                    fontSize: 12,
                  }}
                >
                  {folderOptions
                    .filter((f) => f !== 'Semua')
                    .map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                </select>
                <select
                  value={newMonthCode}
                  onChange={(e) => setNewMonthCode(e.target.value)}
                  aria-label="Pilih bulan"
                  style={{
                    flex: '1 1 110px',
                    padding: '7px 9px',
                    borderRadius: 10,
                    background: 'var(--surface-card)',
                    border: '1px solid var(--accent-secondary)',
                    fontSize: 12,
                  }}
                >
                  {Object.entries(MONTH_LABELS).map(([code, name]) => (
                    <option key={code} value={code}>
                      {name}
                    </option>
                  ))}
                </select>
                <button type="submit" className="btn-primary" style={{ padding: '7px 12px', fontSize: 12 }}>
                  + Bulan
                </button>
              </form>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {monthsForManageFolder.map((mCode) => (
                  <div
                    key={mCode}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: 'var(--surface-card)',
                      border: '1px solid var(--accent-secondary)',
                      fontSize: 11.5,
                      fontWeight: 600,
                    }}
                  >
                    <span>{MONTH_LABELS[mCode] ?? mCode}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteMonth(activeManageFolder, mCode)}
                      aria-label={`Hapus bulan ${MONTH_LABELS[mCode] ?? mCode}`}
                      style={{
                        color: 'var(--status-locked)',
                        display: 'inline-flex',
                        alignItems: 'center',
                      }}
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Tambah Folder */}
            <form
              onSubmit={handleAddFolder}
              style={{
                padding: 12,
                borderRadius: 14,
                background: 'var(--bg-primary)',
                border: '1px solid color-mix(in srgb, var(--accent-secondary) 55%, transparent)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
                <FolderPlus size={14} style={{ color: 'var(--accent-primary)' }} />
                <span>Tambah Folder / Amplop Baru</span>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <input
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="Misal: 2027 atau Liburan Bali..."
                  style={{
                    flex: 1,
                    padding: '8px 11px',
                    borderRadius: 10,
                    background: 'var(--surface-card)',
                    border: '1px solid var(--accent-secondary)',
                    fontSize: 12.5,
                    outline: 'none',
                  }}
                />
                <button type="submit" className="btn-primary" style={{ padding: '8px 14px', fontSize: 12 }}>
                  Buat
                </button>
              </div>
            </form>

            {/* Section 3: Hapus Folder */}
            <div
              style={{
                padding: 12,
                borderRadius: 14,
                background: 'var(--bg-primary)',
                border: '1px solid color-mix(in srgb, var(--accent-secondary) 55%, transparent)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
                <FolderMinus size={14} style={{ color: 'var(--status-locked)' }} />
                <span>Hapus Folder</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {folderOptions
                  .filter((f) => f !== 'Semua')
                  .map((folder) => (
                    <div
                      key={folder}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '5px 10px',
                        borderRadius: 999,
                        background: 'var(--surface-card)',
                        border: '1px solid var(--accent-secondary)',
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      <span>{folder}</span>
                      <button
                        type="button"
                        onClick={() => handleDeleteFolder(folder)}
                        aria-label={`Hapus folder ${folder}`}
                        title={`Hapus folder ${folder}`}
                        style={{
                          color: 'var(--status-locked)',
                          display: 'inline-flex',
                          alignItems: 'center',
                        }}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleSaveAlbumToCloud()}
              disabled={isSavingCloud}
              className="btn-primary"
              style={{ width: '100%' }}
            >
              <Save size={14} />
              <span>{isSavingCloud ? 'Menyimpan ke Cloud...' : 'Simpan Perubahan ke Cloud'}</span>
            </button>
            {cloudSaveStatus && (
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  textAlign: 'center',
                  color: cloudSaveStatus.startsWith('Gagal')
                    ? 'var(--status-locked)'
                    : 'var(--status-unlocked)',
                }}
              >
                {cloudSaveStatus}
              </div>
            )}
          </div>
        </div>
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

                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openEditPhoto(focusedPhoto);
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        color: 'var(--accent-primary)',
                        fontWeight: 600,
                      }}
                    >
                      <Pencil size={13} /> Edit
                    </button>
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
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload & Edit/Crop Photo Modal */}
      {showUploadModal && (
        <div
          className="layer-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Tambah atau edit foto kenangan"
          onClick={closeUploadModal}
        >
          <form
            onSubmit={handleSavePhoto}
            className="keepsake-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 440,
              maxHeight: '86dvh',
              overflowY: 'auto',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 className="font-display" style={{ fontSize: 19 }}>
                {isCropping
                  ? 'Crop & Atur Posisi Foto'
                  : editingPhotoId
                  ? 'Edit Foto Kenangan'
                  : 'Tambah Foto ke Album'}
              </h3>
              <button
                type="button"
                onClick={closeUploadModal}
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

            {isCropping && (rawImageUrl || previewUrl) ? (
              <PhotoCropEditor
                sourceUrl={rawImageUrl || previewUrl}
                onCancel={() => setIsCropping(false)}
                onApply={(cropped) => {
                  setPreviewUrl(cropped);
                  setIsCropping(false);
                }}
              />
            ) : (
              <>
                <div style={{ position: 'relative' }}>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                      width: '100%',
                      height: 150,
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

                  {previewUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        if (!rawImageUrl) setRawImageUrl(previewUrl);
                        setIsCropping(true);
                      }}
                      className="btn-soft"
                      style={{
                        position: 'absolute',
                        bottom: 8,
                        right: 8,
                        padding: '5px 10px',
                        fontSize: 11.5,
                        background: 'color-mix(in srgb, var(--surface-card) 92%, transparent)',
                      }}
                    >
                      <Crop size={12} />
                      <span>Crop / Edit</span>
                    </button>
                  )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>
                      Tanggal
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
                      Folder (kosong = tahun)
                    </label>
                    <input
                      type="text"
                      value={photoFolder}
                      onChange={(e) => setPhotoFolder(e.target.value)}
                      placeholder={photoDate.slice(0, 4)}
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

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <input
                    type="text"
                    value={photoLabel}
                    onChange={(e) => setPhotoLabel(e.target.value)}
                    placeholder="Label momen..."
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

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={(!previewUrl && !editingPhotoId) || isProcessingImg}
                >
                  {editingPhotoId
                    ? 'Simpan Perubahan'
                    : `Simpan ke Amplop ${photoFolder.trim() || photoDate.slice(0, 4)}`}
                </button>
              </>
            )}
          </form>
        </div>
      )}

      {/* Enlarged Read Note Modal */}
      {readingNote && (
        <div
          className="layer-modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setReadingNote(null)}
        >
          <div
            className="keepsake-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 420,
              maxHeight: '78dvh',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div className="washi-tape" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="stamp-badge">
                {readingNote.sticker} {formatIndonesianDate(readingNote.createdAt)}
              </span>
              <button
                type="button"
                onClick={() => setReadingNote(null)}
                aria-label="Tutup catatan"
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
            <div
              className="font-handwriting"
              style={{
                fontSize: 22,
                lineHeight: 1.45,
                overflowY: 'auto',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {readingNote.content}
            </div>
          </div>
        </div>
      )}

      {/* Month Notes Modal */}
      {showNotesModal && (
        <div
          className="layer-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Notes bulan ini"
          onClick={() => setShowNotesModal(false)}
        >
          <div
            className="keepsake-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 440,
              maxHeight: '82dvh',
              overflowY: 'auto',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div className="washi-tape" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <StickyNote size={18} style={{ color: 'var(--accent-primary)' }} />
                <h3 className="font-display" style={{ fontSize: 19 }}>
                  Notes {selectedFolder}
                  {selectedMonth !== 'Semua' ? ` › ${MONTH_LABELS[selectedMonth] ?? selectedMonth}` : ''}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowNotesModal(false)}
                aria-label="Tutup notes"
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

            <form onSubmit={handleAddMonthNote} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', gap: 4 }}>
                {NOTE_STICKERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setNoteSticker(s)}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      fontSize: 14,
                      background:
                        noteSticker === s
                          ? 'color-mix(in srgb, var(--accent-secondary) 60%, transparent)'
                          : 'transparent',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <textarea
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Tulis catatan kecil untuk bulan ini..."
                rows={2}
                required
                style={{
                  padding: '9px 12px',
                  borderRadius: 12,
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--accent-secondary)',
                  fontSize: 13.5,
                  resize: 'none',
                  outline: 'none',
                }}
              />

              <button type="submit" className="btn-primary" style={{ fontSize: 12.5 }}>
                Simpan Notes
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {notesForCurrentMonth.length === 0 ? (
                <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', textAlign: 'center', padding: 8 }}>
                  Belum ada notes di bulan ini. Yuk tulis satu!
                </p>
              ) : (
                notesForCurrentMonth.map((note) => (
                  <div
                    key={note.id}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 12,
                      background: 'var(--bg-primary)',
                      border: '1px solid color-mix(in srgb, var(--accent-secondary) 60%, transparent)',
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 17 }}>{note.sticker}</span>
                      <div>
                        <p className="font-handwriting" style={{ fontSize: 18, lineHeight: 1.25 }}>
                          {note.content}
                        </p>
                        <span style={{ fontSize: 10, color: 'var(--text-secondary)' }}>
                          {formatIndonesianDate(note.createdAt)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteMonthNote(note.id)}
                      aria-label="Hapus note"
                      style={{ color: 'var(--status-locked)', display: 'inline-flex', padding: 2 }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
