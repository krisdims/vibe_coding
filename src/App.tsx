import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import { AlwaysTimeBar } from './components/AlwaysTimeBar';
import { BackgroundLayer } from './components/BackgroundLayer';
import { CharacterPopup } from './components/CharacterPopup';
import { PageNavigation } from './components/PageNavigation';
import { PageTransition } from './components/PageTransition';
import { SettingsModal } from './components/SettingsModal';
import {
  HINT_REACTION,
  LOCKED_CAPSULE_CAPTIONS,
  LOVE_BURST_CAPTIONS,
  PAGE_ENTRY_REACTIONS,
  PASSWORD_WRONG_CAPTIONS,
} from './data/characters';
import { SONGS } from './data/songs';
import { DEFAULT_THEME_ID, getThemeById } from './data/themes';
import { AlbumPage } from './pages/AlbumPage';
import { ClosingPage } from './pages/ClosingPage';
import { IntroPage } from './pages/IntroPage';
import { PasswordGatePage } from './pages/PasswordGatePage';
import { TimeMessagePage } from './pages/TimeMessagePage';
import { CharacterEventPayload, PageId, SongTrack, ThemeId } from './types';
import {
  checkCloudSyncReady,
  deleteRemoteSong,
  fetchRemoteSongs,
  fetchSiteState,
  uploadAndSaveRemoteSong,
  upsertSiteState,
  upsertSiteStateWithStatus,
} from './services/supabaseService';
import { audioEngine } from './utils/audioEngine';
import { deleteCustomAudio, getAllCustomAudio, saveCustomAudio } from './utils/mediaDb';

const THEME_STORAGE_KEY = 'ourmoments_theme_v1';
const AUTH_SESSION_KEY = 'ourmoments_unlocked_v1';

function getInitialThemeId(): ThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
    if (saved) return saved;
  } catch {
    // ignore
  }
  return DEFAULT_THEME_ID;
}

function getInitialAuth(): boolean {
  try {
    return sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export const App: React.FC = () => {
  const [themeId, setThemeId] = useState<ThemeId>(getInitialThemeId);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(getInitialAuth);
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    getInitialAuth() ? 'intro' : 'gate'
  );
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Persistent background music state (controlled via unified SettingsModal)
  const [customTracks, setCustomTracks] = useState<SongTrack[]>([]);
  const allTracks = useMemo(() => [...SONGS, ...customTracks], [customTracks]);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [cloudSyncReady, setCloudSyncReady] = useState<boolean | null>(null);

  // Center-burst character notification state
  const [characterEvent, setCharacterEvent] = useState<CharacterEventPayload | null>(null);
  const reactionSeedRef = useRef(0);

  const currentTheme = useMemo(() => getThemeById(themeId), [themeId]);

  useEffect(() => {
    const root = document.documentElement;
    const { tokens, fonts, id, isDark, decoration } = currentTheme;
    root.setAttribute('data-theme', id);
    root.setAttribute('data-is-dark', String(isDark));
    root.setAttribute('data-decoration', decoration);

    root.style.setProperty('--bg-primary', tokens.bgPrimary);
    root.style.setProperty('--surface-card', tokens.surfaceCard);
    root.style.setProperty('--accent-primary', tokens.accentPrimary);
    root.style.setProperty('--accent-secondary', tokens.accentSecondary);
    root.style.setProperty('--text-primary', tokens.textPrimary);
    root.style.setProperty('--text-secondary', tokens.textSecondary);
    root.style.setProperty('--status-locked', tokens.statusLocked);
    root.style.setProperty('--status-unlocked', tokens.statusUnlocked);
    root.style.setProperty('--particle-color', tokens.particleColor);

    root.style.setProperty('--font-display', fonts.display);
    root.style.setProperty('--font-body', fonts.body);
    root.style.setProperty('--font-handwriting', fonts.handwriting);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch {
      // ignore
    }
  }, [currentTheme]);

  // Load cross-device theme, active track, and custom uploaded audio tracks from Supabase
  useEffect(() => {
    let active = true;
    const createdUrls: string[] = [];

    const syncFromCloud = async () => {
      const ready = await checkCloudSyncReady();
      if (active) setCloudSyncReady(ready);

      const remoteTheme = await fetchSiteState<ThemeId>('theme_id');
      if (active && remoteTheme) {
        setThemeId(remoteTheme);
      } else if (active && ready) {
        void upsertSiteState('theme_id', themeId);
      }

      const remoteSongs = await fetchRemoteSongs();
      const remoteTrackId = await fetchSiteState<string>('active_track_id');

      if (active && remoteSongs !== null) {
        setCustomTracks(remoteSongs);
        if (remoteTrackId) {
          const combined = [...SONGS, ...remoteSongs];
          const foundIdx = combined.findIndex((t) => t.id === remoteTrackId);
          if (foundIdx !== -1) setTrackIndex(foundIdx);
        }
        return;
      }

      try {
        const records = await getAllCustomAudio();
        if (!active) return;
        const mapped: SongTrack[] = records.map((rec) => {
          const url = URL.createObjectURL(rec.blob);
          createdUrls.push(url);
          return {
            id: rec.id,
            title: rec.title,
            artist: 'Lagu Pilihanmu',
            bpm: 80,
            notes: [],
            src: url,
            themeId: rec.themeId,
            isCustom: true,
          };
        });
        setCustomTracks(mapped);
      } catch {
        // ignore if IndexedDB unavailable
      }
    };

    void syncFromCloud();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void syncFromCloud();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      active = false;
      document.removeEventListener('visibilitychange', handleVisibility);
      createdUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  useEffect(() => {
    audioEngine.setOnTrackEnded(() => {
      setTrackIndex((prev) => (prev + 1) % allTracks.length);
    });
  }, [allTracks.length]);

  useEffect(() => {
    if (isPlaying) {
      audioEngine.playTrack(allTracks[trackIndex] ?? allTracks[0]);
    } else {
      audioEngine.pause();
    }
  }, [isPlaying, trackIndex, allTracks]);

  const handleSelectTheme = useCallback(
    (nextId: ThemeId) => {
      setThemeId(nextId);
      void upsertSiteState('theme_id', nextId);
      // Automatically switch to a custom track matched to this theme if one exists
      const matchedIdx = allTracks.findIndex((t) => t.themeId === nextId);
      if (matchedIdx !== -1) {
        setTrackIndex(matchedIdx);
        void upsertSiteState('active_track_id', allTracks[matchedIdx].id);
      }
    },
    [allTracks]
  );

  const handleUploadTrack = useCallback(
    async (file: File, title: string, themeScope: ThemeId | 'all') => {
      const id = `custom-audio-${Date.now()}`;
      const remoteTrack = await uploadAndSaveRemoteSong(id, file, title, themeScope);

      let newTrack: SongTrack;
      if (remoteTrack) {
        newTrack = remoteTrack;
      } else {
        await saveCustomAudio({
          id,
          title,
          themeId: themeScope,
          blob: file,
          createdAt: new Date().toISOString(),
        });
        const url = URL.createObjectURL(file);
        newTrack = {
          id,
          title,
          artist: 'Lagu Pilihanmu',
          bpm: 80,
          notes: [],
          src: url,
          themeId: themeScope,
          isCustom: true,
        };
      }

      setCustomTracks((prev) => {
        const next = [...prev, newTrack];
        setTrackIndex(SONGS.length + next.length - 1);
        return next;
      });
      setIsPlaying(true);
    },
    []
  );

  const handleDeleteCustomTrack = useCallback(
    (id: string) => {
      setCustomTracks((prev) => {
        const target = prev.find((t) => t.id === id);
        if (target?.src && target.src.startsWith('blob:')) URL.revokeObjectURL(target.src);
        const filtered = prev.filter((t) => t.id !== id);
        setTrackIndex((curr) => (curr >= SONGS.length + filtered.length ? 0 : curr));
        return filtered;
      });
      void deleteRemoteSong(id);
      void deleteCustomAudio(id);
    },
    []
  );

  const triggerCharacter = useCallback((payload: CharacterEventPayload) => {
    reactionSeedRef.current += 1;
    setCharacterEvent({ ...payload, key: reactionSeedRef.current });
  }, []);

  const navigateWithTransition = useCallback(
    (target: PageId, nextReaction?: CharacterEventPayload) => {
      if (target === currentPage || isTransitioning) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        setCurrentPage(target);
        if (nextReaction) triggerCharacter(nextReaction);
        return;
      }

      setIsTransitioning(true);
      window.setTimeout(() => {
        setCurrentPage(target);
      }, 280);

      window.setTimeout(() => {
        setIsTransitioning(false);
        if (nextReaction) {
          triggerCharacter(nextReaction);
        }
      }, 650);
    },
    [currentPage, isTransitioning, triggerCharacter]
  );

  const handleUnlockSuccess = useCallback(() => {
    try {
      sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
    } catch {
      // ignore
    }
    setIsAuthenticated(true);
    setIsPlaying(true);
    navigateWithTransition('intro', PAGE_ENTRY_REACTIONS.intro);
  }, [navigateWithTransition]);

  const handleWrongPassword = useCallback(() => {
    const caption =
      PASSWORD_WRONG_CAPTIONS[Math.floor(Math.random() * PASSWORD_WRONG_CAPTIONS.length)];
    triggerCharacter({ mood: 'confused', caption });
  }, [triggerCharacter]);

  const handleRequestHint = useCallback(() => {
    triggerCharacter(HINT_REACTION);
  }, [triggerCharacter]);

  const handleNavigateAuthed = useCallback(
    (target: Exclude<PageId, 'gate'>) => {
      if (!isAuthenticated) return;
      navigateWithTransition(target, PAGE_ENTRY_REACTIONS[target]);
    },
    [isAuthenticated, navigateWithTransition]
  );

  const handleLockBack = useCallback(() => {
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
    setIsPlaying(false);
    setIsAuthenticated(false);
    navigateWithTransition('gate', {
      mood: 'idle',
      caption: 'Kotak kenangan dikunci kembali dengan aman. Sampai jumpa lagi!',
    });
  }, [navigateWithTransition]);

  const handleLockedCapsuleTap = useCallback(() => {
    const caption =
      LOCKED_CAPSULE_CAPTIONS[Math.floor(Math.random() * LOCKED_CAPSULE_CAPTIONS.length)];
    triggerCharacter({ mood: 'letter', caption });
  }, [triggerCharacter]);

  const handleCapsuleCreated = useCallback(() => {
    triggerCharacter({
      mood: 'celebrate',
      caption: 'Yeay! Kapsul pesanmu sudah disegel rapi untuk dibuka di masa depan!',
    });
  }, [triggerCharacter]);

  const handleSendLove = useCallback(() => {
    const caption =
      LOVE_BURST_CAPTIONS[Math.floor(Math.random() * LOVE_BURST_CAPTIONS.length)];
    triggerCharacter({ mood: 'love', caption });
  }, [triggerCharacter]);

  const renderPage = () => {
    if (!isAuthenticated || currentPage === 'gate') {
      return (
        <PasswordGatePage
          onUnlockSuccess={handleUnlockSuccess}
          onWrongPassword={handleWrongPassword}
          onRequestHint={handleRequestHint}
        />
      );
    }

    switch (currentPage) {
      case 'intro':
        return <IntroPage onStartJourney={() => handleNavigateAuthed('album')} />;
      case 'album':
        return <AlbumPage />;
      case 'messages':
        return (
          <TimeMessagePage
            onLockedTap={handleLockedCapsuleTap}
            onCapsuleCreated={handleCapsuleCreated}
          />
        );
      case 'closing':
        return (
          <ClosingPage
            onSendLove={handleSendLove}
            onReplayJourney={() => handleNavigateAuthed('intro')}
            onLockBack={handleLockBack}
          />
        );
      default:
        return null;
    }
  };

  return (
    <main className="app-shell">
      {/* z-0: Ambient Living Background */}
      <BackgroundLayer theme={currentTheme} />

      {/* z-20: Persistent Global HUD */}
      <div className="layer-hud">
        {/* Always-present live time counter once unlocked */}
        {isAuthenticated && currentPage !== 'gate' && <AlwaysTimeBar />}

        {/* Single unified Settings button (Theme + Music) + Lock */}
        <div className="hud-top-right">
          <SettingsModal
            currentTheme={currentTheme}
            onSelectTheme={handleSelectTheme}
            tracks={allTracks}
            currentTrackIndex={trackIndex}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying((p) => !p)}
            onNextTrack={() => {
              const nextIdx = (trackIndex + 1) % allTracks.length;
              setTrackIndex(nextIdx);
              if (allTracks[nextIdx]) {
                void upsertSiteState('active_track_id', allTracks[nextIdx].id);
              }
            }}
            onSelectTrack={(idx) => {
              setTrackIndex(idx);
              setIsPlaying(true);
              if (allTracks[idx]) {
                void upsertSiteState('active_track_id', allTracks[idx].id);
              }
            }}
            onUploadTrack={handleUploadTrack}
            onDeleteCustomTrack={handleDeleteCustomTrack}
            cloudSyncReady={cloudSyncReady}
            onSaveSettingsToCloud={async () => {
              const tRes = await upsertSiteStateWithStatus('theme_id', themeId);
              const activeTrack = allTracks[trackIndex];
              if (activeTrack) {
                await upsertSiteStateWithStatus('active_track_id', activeTrack.id);
              }
              return tRes.message;
            }}
          />
          {isAuthenticated && currentPage !== 'gate' && (
            <button
              type="button"
              onClick={handleLockBack}
              className="hud-pill"
              aria-label="Kunci kembali kotak kenangan"
              title="Kunci kembali"
              style={{ padding: '7px 10px', color: 'var(--text-primary)' }}
            >
              <Lock size={14} style={{ color: 'var(--accent-primary)' }} />
            </button>
          )}
        </div>

        {isAuthenticated && currentPage !== 'gate' && (
          <PageNavigation
            currentPage={currentPage}
            onNavigate={handleNavigateAuthed}
          />
        )}
      </div>

      {/* z-10: Active Viewport-Locked Page */}
      {renderPage()}

      {/* z-35: Center-Burst Notification + Mascot */}
      <CharacterPopup
        key={characterEvent?.key ?? 0}
        event={characterEvent}
        onDismiss={() => setCharacterEvent(null)}
      />

      {/* z-40: Expressive Page Transition Curtain */}
      <PageTransition active={isTransitioning} />
    </main>
  );
};

export default App;
