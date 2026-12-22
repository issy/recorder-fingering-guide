// Type definitions for the Recorder Fingering Guide app
// Import these types via: import * as Types from '@/types/index'

export type NoteChar = "C" | "D" | "E" | "F" | "G" | "A" | "B";

export type NoteNumber = 3 | 4 | 5 | 6 | 7;

export type Octave = NoteNumber;
export type OctaveNumber = 4 | 5 | 6;

export type FingerOpening = "open" | "1" | "2" | "3" | "4";

export type KeySignature =
  | "C"
  | "G"
  | "D"
  | "A"
  | "E"
  | "F"
  | "Bb"
  | "Eb"
  | "Ab"
  | "Db"
  | "Gb"
  | "F#"
  | "C#"
  | "G#"
  | "D#"
  | "A#";

export type RecorderOctave =
  | { octave: 4; note: NoteChar }
  | { octave: 5; note: NoteChar }
  | { octave: 6; note: NoteChar };

export type Note =
  | { noteId: `${number}`; noteChar: NoteChar; octave: 4 }
  | { noteId: `${number}`; noteChar: NoteChar; octave: 5 }
  | { noteId: `${number}`; noteChar: NoteChar; octave: 6 }
  | { noteId: `${number}`; noteChar: NoteChar; octave: 7 };

export interface Fingering {
  note: string;
  octave: number;
  opening: FingerOpening;
}

export type FingeringDataEntry = {
  [key: string]: Fingering[];
};

// OctaveNoteMap maps octave numbers to note characters for each octave
export type OctaveNoteMap = {
  4: Record<NoteChar, number>;
  5: Record<NoteChar, number>;
  6: Record<NoteChar, number>;
  7: Record<NoteChar, number>;
};
