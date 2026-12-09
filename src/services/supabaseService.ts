import { supabase } from '../lib/supabase';
import { PhotoMemory, SongTrack, ThemeId, TimeCapsuleMessage } from '../types';

// --- Time Capsules ---

export async function fetchRemoteCapsules(): Promise<TimeCapsuleMessage[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('time_capsules')
    .select('*')
    .order('unlock_at', { ascending: true });
  if (error || !data) return null;
  return data as TimeCapsuleMessage[];
}

export async function insertRemoteCapsule(capsule: TimeCapsuleMessage): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('time_capsules').insert({
    id: capsule.id,
    sender_name: capsule.sender_name,
    title: capsule.title,
    message_content: capsule.message_content,
    theme_color: capsule.theme_color,
    sticker: capsule.sticker,
    created_at: capsule.created_at,
    unlock_at: capsule.unlock_at,
  });
  return !error;
}

export async function deleteRemoteCapsule(id: string): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('time_capsules').delete().eq('id', id);
  return !error;
}

// --- Photo Memories + Storage ---

export async function fetchRemotePhotos(): Promise<PhotoMemory[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('photo_memories')
    .select('*')
    .order('date', { ascending: true });
  if (error || !data) return null;

  return data.map((row) => ({
    id: String(row.id),
    date: String(row.date).slice(0, 10),
    label: String(row.label ?? 'Kenangan'),
    location: String(row.location ?? 'Ruang Kita'),
    caption: String(row.caption),
    story: String(row.story),
    scene: 'sunset-walk',
    imageUrl: String(row.image_url),
    isCustom: true,
  }));
}

export async function uploadAndSaveRemotePhotoDetailed(
  id: string,
  dataUrlOrBlob: Blob | string,
  meta: Omit<PhotoMemory, 'id' | 'imageUrl' | 'scene' | 'isCustom'>
): Promise<{ photo: PhotoMemory | null; error?: string }> {
  if (!supabase) return { photo: null, error: 'Supabase belum terkonfigurasi.' };

  let blob: Blob;
  if (typeof dataUrlOrBlob === 'string') {
    const res = await fetch(dataUrlOrBlob);
    blob = await res.blob();
  } else {
    blob = dataUrlOrBlob;
  }

  const filePath = `${id}.jpg`;
  const { error: uploadError } = await supabase.storage
    .from('photos')
    .upload(filePath, blob, { contentType: blob.type || 'image/jpeg', upsert: true });

  if (uploadError) {
    return { photo: null, error: `Storage photos: ${uploadError.message}` };
  }

  const { data: pub } = supabase.storage.from('photos').getPublicUrl(filePath);
  const publicUrl = pub.publicUrl;

  const { error: dbError } = await supabase.from('photo_memories').upsert(
    {
      id,
      date: meta.date,
      label: meta.label,
      location: meta.location,
      caption: meta.caption,
      story: meta.story,
      image_url: publicUrl,
    },
    { onConflict: 'id' }
  );

  if (dbError) {
    return { photo: null, error: `Tabel photo_memories: ${dbError.message}` };
  }

  return {
    photo: {
      id,
      ...meta,
      scene: 'sunset-walk',
      imageUrl: publicUrl,
      isCustom: true,
    },
  };
}

export async function uploadAndSaveRemotePhoto(
  id: string,
  dataUrlOrBlob: Blob | string,
  meta: Omit<PhotoMemory, 'id' | 'imageUrl' | 'scene' | 'isCustom'>
): Promise<PhotoMemory | null> {
  const res = await uploadAndSaveRemotePhotoDetailed(id, dataUrlOrBlob, meta);
  return res.photo;
}

export async function deleteRemotePhoto(id: string): Promise<boolean> {
  if (!supabase) return false;
  await supabase.storage.from('photos').remove([`${id}.jpg`]);
  const { error } = await supabase.from('photo_memories').delete().eq('id', id);
  return !error;
}

// --- Custom Music + Storage ---

export async function fetchRemoteSongs(): Promise<SongTrack[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('custom_songs')
    .select('*')
    .order('created_at', { ascending: true });
  if (error || !data) return null;

  return data.map((row) => ({
    id: String(row.id),
    title: String(row.title),
    artist: String(row.artist ?? 'Lagu Pilihanmu'),
    bpm: 80,
    notes: [],
    src: String(row.audio_url),
    themeId: (row.theme_id as ThemeId | 'all') ?? 'all',
    isCustom: true,
  }));
}

export async function uploadAndSaveRemoteSong(
  id: string,
  file: File,
  title: string,
  themeId: ThemeId | 'all'
): Promise<SongTrack | null> {
  if (!supabase) return null;

  const ext = file.name.split('.').pop()?.toLowerCase() || 'mp3';
  const filePath = `${id}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('music')
    .upload(filePath, file, { contentType: file.type || 'audio/mpeg', upsert: true });

  if (uploadError) return null;

  const { data: pub } = supabase.storage.from('music').getPublicUrl(filePath);
  const publicUrl = pub.publicUrl;

  const { error: dbError } = await supabase.from('custom_songs').insert({
    id,
    title,
    artist: 'Lagu Pilihanmu',
    audio_url: publicUrl,
    theme_id: themeId,
  });

  if (dbError) return null;

  return {
    id,
    title,
    artist: 'Lagu Pilihanmu',
    bpm: 80,
    notes: [],
    src: publicUrl,
    themeId,
    isCustom: true,
  };
}

export async function deleteRemoteSong(id: string): Promise<boolean> {
  if (!supabase) return false;
  // Remove common extensions from storage if present
  await supabase.storage.from('music').remove([`${id}.mp3`, `${id}.wav`, `${id}.ogg`, `${id}.m4a`]);
  const { error } = await supabase.from('custom_songs').delete().eq('id', id);
  return !error;
}

// --- Cross-Device Site State (Theme, Active Track, Folders, Months, Notes) ---

export async function checkCloudSyncReady(): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('site_state').select('key').limit(1);
    return !error;
  } catch {
    return false;
  }
}

export async function fetchSiteState<T>(key: string): Promise<T | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('site_state')
      .select('value')
      .eq('key', key)
      .maybeSingle();
    if (error || !data) return null;
    return data.value as T;
  } catch {
    return null;
  }
}

export async function upsertSiteState<T>(key: string, value: T): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('site_state').upsert(
    {
      key,
      value,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'key' }
  );
  return !error;
}

export async function upsertSiteStateWithStatus<T>(
  key: string,
  value: T
): Promise<{ ok: boolean; message: string }> {
  if (!supabase) return { ok: false, message: 'Supabase belum terkonfigurasi.' };
  const { error } = await supabase.from('site_state').upsert(
    {
      key,
      value,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'key' }
  );
  if (error) {
    return { ok: false, message: `Gagal simpan (${error.message})` };
  }
  return { ok: true, message: 'Tersimpan ke Cloud! Silakan refresh di HP.' };
}
