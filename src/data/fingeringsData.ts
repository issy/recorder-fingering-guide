// Recorder fingerings data
// Structure: octave contains notes, each note contains array of fingerings

import { Fingering } from "@/types";

// Recorder fingerings for common notes across different ranges
// thumb = thumb hole, finger[0-4] = holes 1-4 (from top), finger[5] = bell (usually)
export const fingeringsData: Record<string, Fingering[]> = {
  "4": [
    { note: "C", octave: 4, opening: "open" as const },
    { note: "D", octave: 4, opening: "1" as const },
    { note: "E", octave: 4, opening: "1" as const },
    { note: "F", octave: 4, opening: "1" as const },
    { note: "G", octave: 4, opening: "1" as const },
  ],
  "5": [
    { note: "A", octave: 5, opening: "2" as const },
    { note: "B", octave: 5, opening: "3" as const },
    { note: "C", octave: 5, opening: "2" as const },
    { note: "D", octave: 5, opening: "3" as const },
    { note: "E", octave: 5, opening: "2" as const },
    { note: "F", octave: 5, opening: "1" as const },
  ],
  "6": [
    { note: "G", octave: 6, opening: "4" as const },
    { note: "A", octave: 6, opening: "3" as const },
    { note: "B", octave: 6, opening: "2" as const },
    { note: "C", octave: 6, opening: "1" as const },
    { note: "D", octave: 6, opening: "1" as const },
  ],
  "7": [
    { note: "E", octave: 7, opening: "2" as const },
    { note: "F", octave: 7, opening: "2" as const },
    { note: "G", octave: 7, opening: "4" as const },
  ],
} as const;
export default fingeringsData;

// Export for type checking
export type FingeringData = typeof fingeringsData;

// Helper function to get all notes across all octaves
export function getAllNotes(): { noteId: number; note: string; octave: number }[] {
  const allNotes: { noteId: number; note: string; octave: number }[] = [];

  for (const octave in fingeringsData) {
    const notes = fingeringsData[octave];
    notes.forEach((fingering) => {
      allNotes.push({
        noteId: parseInt(octave),
        note: fingering.note,
        octave: fingering.octave,
      });
    });
  }

  return allNotes.sort((a, b) => a.octave - b.octave);
}

// Get fingerings for a specific note
export function getNoteFingerings(noteId: number): Fingering[] {
  return fingeringsData[`${noteId}`] || [];
}

// Get a note's fingerings filtered by key signature
export function getNoteFingeringsAllOctaves(note: string): Fingering[] {
  const results: Fingering[] = [];

  for (const octave in fingeringsData) {
    const octaveNotes = fingeringsData[octave];
    const octaveFingering = octaveNotes.find((f: Fingering) => f.note === note);
    if (octaveFingering) {
      results.push(octaveFingering);
    }
  }

  return results;
}
