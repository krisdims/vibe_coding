import { SongTrack } from '../types';

export const SONGS: SongTrack[] = [
  {
    id: 'track-1',
    title: 'Kotak Musik Senja',
    artist: 'OurMoments Lullaby',
    bpm: 78,
    // Gentle Cmaj7 - Am7 - Fmaj7 - G6 arpeggio in MIDI notes
    notes: [60, 64, 67, 71, 67, 64, 57, 60, 64, 67, 64, 60, 53, 57, 60, 64, 60, 57, 55, 59, 62, 64, 62, 59],
  },
  {
    id: 'track-2',
    title: 'Gerimis di Jendela',
    artist: 'Warm Rhodes Box',
    bpm: 70,
    // Soft Fmaj7 - Em7 - Dm7 - Cmaj7 melody
    notes: [65, 69, 72, 76, 72, 69, 64, 67, 71, 74, 71, 67, 62, 65, 69, 72, 69, 65, 60, 64, 67, 71, 67, 64],
  },
  {
    id: 'track-3',
    title: 'Langkah Kecil Kita',
    artist: 'Pastel Chimes',
    bpm: 84,
    // Bright nostalgic G - D/F# - Em7 - Cadd9
    notes: [67, 71, 74, 78, 74, 71, 66, 69, 74, 76, 74, 69, 64, 67, 71, 74, 71, 67, 60, 64, 67, 74, 71, 67],
  },
];
