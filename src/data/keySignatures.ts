// Key signature data for recorder
// Maps key signatures to altered notes
// When a key is selected, notes in the "altered" set will be filtered out

import { FingerOpening } from "@/types";
import { fingeringsData } from "./fingeringsData";

export interface KeySignatureData {
  key: string;
  description: string;
  alteredNotes: Record<string, string>;
}

export const KEY_SIGNATURES: KeySignatureData[] = [
  {
    key: "C",
    description: "No sharps or flats",
    alteredNotes: {
      E: "E",
      F: "F",
      G: "G",
      A: "A",
      B: "B",
    },
  },
  {
    key: "G",
    description: "One sharp",
    alteredNotes: {
      F: "F#",
      E: "E",
      G: "G",
      A: "A",
      B: "B",
    },
  },
  {
    key: "D",
    description: "Two sharps",
    alteredNotes: {
      E: "E#",
      F: "F",
      G: "G#",
      A: "A",
      B: "B",
    },
  },
  {
    key: "A",
    description: "Three sharps",
    alteredNotes: {
      E: "E#",
      F: "F#",
      G: "G#",
      A: "A",
      B: "B",
    },
  },
  {
    key: "E",
    description: "Four sharps",
    alteredNotes: {
      E: "E#",
      F: "F#",
      G: "G#",
      A: "A#",
      B: "B",
    },
  },
  {
    key: "Bb",
    description: "Two flats",
    alteredNotes: {
      E: "E",
      F: "F",
      G: "Gb",
      A: "A",
      B: "Bb",
    },
  },
  {
    key: "Eb",
    description: "Three flats",
    alteredNotes: {
      E: "Eb",
      F: "F",
      G: "Gb",
      A: "A",
      B: "Bb",
    },
  },
  {
    key: "Ab",
    description: "Four flats",
    alteredNotes: {
      E: "Eb",
      F: "Fb",
      G: "Gb",
      A: "Ab",
      B: "Bb",
    },
  },
  {
    key: "Db",
    description: "Five flats",
    alteredNotes: {
      E: "Eb",
      F: "Fb",
      G: "Gb",
      A: "Ab",
      B: "Bb",
    },
  },
  {
    key: "Gb",
    description: "Six flats",
    alteredNotes: {
      E: "Eb",
      F: "Fb",
      G: "Gb",
      A: "Ab",
      B: "Bb",
    },
  },
  {
    key: "Cb",
    description: "Seven flats",
    alteredNotes: {
      E: "Eb",
      F: "Fb",
      G: "Gb",
      A: "Ab",
      B: "Bb",
    },
  },
];

export default KEY_SIGNATURES;

export function getAlteredNotes(key: string): Record<string, string> {
  return KEY_SIGNATURES.find((k) => k.key === key)?.alteredNotes || {};
}

// Get fingerings for notes filtered by selected key signature
export function getFilteredNotes(
  selectedKey: string,
): { noteId: number; note: string; octave: number; opening: FingerOpening }[] {
  const alteredNotes = getAlteredNotes(selectedKey);

  // Get all notes in the selected key
  const keyNotes: string[] = [];
  const noteOrder = ["C", "D", "E", "F", "G", "A", "B"] as const;

  for (let i = 0; i < noteOrder.length; i++) {
    const note = noteOrder[i];
    const alterations = noteOrder.slice(i + 1);

    // Add note unless it's altered in the key
    if (!alteredNotes[note]) {
      keyNotes.push(note);
    }

    // Add altered notes
    alterations.forEach((alter) => {
      if (alteredNotes[alter]) {
        keyNotes.push(alteredNotes[alter]);
      }
    });
  }

  const allNotes: { noteId: number; note: string; octave: number; opening: FingerOpening }[] = [];

  // Iterate through octaves 4-7
  for (const octaveStr in fingeringsData) {
    const octave = parseInt(octaveStr);
    if (octave < 4 || octave > 7) continue;

    const octaveData = fingeringsData[octaveStr] || [];

    // For each octave, add notes that are in our key
    octaveData.forEach((fingering) => {
      if (keyNotes.includes(fingering.note)) {
        allNotes.push({
          noteId: octave,
          note: fingering.note,
          octave,
          opening: fingering.opening,
        });
      }
    });
  }

  return allNotes;
}
