export type PageId = 'gate' | 'intro' | 'album' | 'messages' | 'closing';

export type ThemeId =
  | 'caramel-latte'
  | 'warm-strawberry'
  | 'matcha-sage'
  | 'lavender-cloud'
  | 'sunset-apricot'
  | 'mint-sorbet'
  | 'honey-oat'
  | 'periwinkle-breeze'
  | 'dusty-rose'
  | 'midnight-stargaze'
  | 'sakura-rain'
  | 'seafoam-shell'
  | 'peachy-gingham'
  | 'botanical-fern'
  | 'berry-velvet'
  | 'lemon-cream'
  | 'vintage-postcard';

export type MotifType =
  | 'bokeh'
  | 'sakura'
  | 'botanical'
  | 'moonlight'
  | 'sunset'
  | 'bubbles'
  | 'fireflies'
  | 'paperplane'
  | 'champagne'
  | 'stargaze'
  | 'washi-sakura'
  | 'waves'
  | 'gingham'
  | 'fern'
  | 'velvet'
  | 'chamomile'
  | 'postcard';

export type CardDecoration =
  | 'washi-tape'
  | 'stitch-wax'
  | 'pressed-leaf'
  | 'sparkle-corner'
  | 'ticket-stamp'
  | 'scalloped'
  | 'paperclip'
  | 'airmail'
  | 'double-line';

export interface ThemeTokens {
  bgPrimary: string;
  surfaceCard: string;
  accentPrimary: string;
  accentSecondary: string;
  textPrimary: string;
  textSecondary: string;
  statusLocked: string;
  statusUnlocked: string;
  particleColor: string;
}

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  subtitle: string;
  isDark: boolean;
  motif: MotifType;
  decoration: CardDecoration;
  fonts: {
    display: string;
    body: string;
    handwriting: string;
  };
  tokens: ThemeTokens;
}

export interface MilestoneItem {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  category: string;
  note: string;
}

export interface PhotoMemory {
  id: string;
  date: string; // YYYY-MM-DD
  folder?: string; // Optional custom folder/envelope name
  label: string;
  location: string;
  caption: string;
  story: string;
  scene: 'sunset-walk' | 'rainy-cafe' | 'starry-night' | 'seaside' | 'picnic' | 'lanterns';
  imageUrl?: string;
  isCustom?: boolean;
}

export interface MonthNote {
  id: string;
  folder: string;
  month: string; // '01'..'12' or 'Semua'
  sticker: string;
  content: string;
  createdAt: string;
}

export interface TimeCapsuleMessage {
  id: string;
  sender_name: string;
  title: string;
  message_content: string;
  theme_color: string;
  sticker: string;
  created_at: string; // ISO
  unlock_at: string; // ISO
}

export interface SongTrack {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  notes: number[]; // MIDI note sequence for built-in music box synth
  src?: string; // Optional external or uploaded ObjectURL audio
  themeId?: ThemeId | 'all';
  isCustom?: boolean;
}

export type CharacterMood =
  | 'idle'
  | 'happy'
  | 'confused'
  | 'celebrate'
  | 'hint'
  | 'time'
  | 'camera'
  | 'letter'
  | 'love';

export interface CharacterEventPayload {
  mood: CharacterMood;
  caption: string;
  key?: number;
}
