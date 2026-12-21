// Recorder fingerings data
// Structure: octave contains notes, each note contains array of fingerings
// Each fingering has the opening state for each hole

export interface Fingering {
  note: string
  octave: number
  opening: string // 'open' | '1' | '2' | '3' | '4' for each hole position
}

// Recorder fingerings for common notes across different ranges
// thumb = thumb hole, finger[0-4] = holes 1-4 (from top), finger[5] = bell (usually)
export const fingeringsData: {
  '4': { 3: Fingering, 4: Fingering, 5: Fingering, 6: Fingering, 7: Fingering }
  '5': { 1: Fingering, 2: Fingering, 3: Fingering, 4: Fingering, 5: Fingering, 6: Fingering }
  '6': { 1: Fingering, 2: Fingering, 3: Fingering, 4: Fingering, 5: Fingering }
  '7': { 1: Fingering, 2: Fingering, 3: Fingering }
} = {
  '4': {
    '3': {
      note: 'C',
      octave: 4,
      opening: 'open' as const,
    },
    '4': {
      note: 'D',
      octave: 4,
      opening: '1' as const,
    },
    '5': {
      note: 'E',
      octave: 4,
      opening: '1' as const,
    },
    '6': {
      note: 'F',
      octave: 4,
      opening: '1' as const,
    },
    '7': {
      note: 'G',
      octave: 4,
      opening: '1' as const,
    },
  },
  '5': {
    '1': {
      note: 'A',
      octave: 5,
      opening: '2' as const,
    },
    '2': {
      note: 'B',
      octave: 5,
      opening: '3' as const,
    },
    '3': {
      note: 'C',
      octave: 5,
      opening: '2' as const,
    },
    '4': {
      note: 'D',
      octave: 5,
      opening: '3' as const,
    },
    '5': {
      note: 'E',
      octave: 5,
      opening: '2' as const,
    },
    '6': {
      note: 'F',
      octave: 5,
      opening: '1' as const,
    },
  },
  '6': {
    '1': {
      note: 'G',
      octave: 6,
      opening: '4' as const,
    },
    '2': {
      note: 'A',
      octave: 6,
      opening: '3' as const,
    },
    '3': {
      note: 'B',
      octave: 6,
      opening: '2' as const,
    },
    '4': {
      note: 'C',
      octave: 6,
      opening: '1' as const,
    },
    '5': {
      note: 'D',
      octave: 6,
      opening: '1' as const,
    },
  },
  '7': {
    '1': {
      note: 'E',
      octave: 7,
      opening: '2' as const,
    },
    '2': {
      note: 'F',
      octave: 7,
      opening: '2' as const,
    },
    '3': {
      note: 'G',
      octave: 7,
      opening: '4' as const,
    },
  },
}

// Export for type checking
export type FingeringData = typeof fingeringsData

// Helper function to get all notes across all octaves
export function getAllNotes(): { noteId: number; note: string; octave: number }[] {
  const allNotes: { noteId: number; note: string; octave: number }[] = []

  for (const octave in fingeringsData) {
    const notes = fingeringsData[octave]
    Object.entries(notes).forEach(([noteId, fingering]) => {
      allNotes.push({
        noteId: parseInt(noteId),
        note: fingering.note,
        octave: parseInt(octave),
      })
    })
  }

  return allNotes.sort((a, b) => a.octave - b.octave)
}

// Get fingerings for a specific note
export function getNoteFingerings(noteId: number): Fingering[] {
  return fingeringsData[`${noteId}`] || []
}

// Get fingerings for a specific note across all octaves
export function getNoteFingeringsAllOctaves(note: string): Fingering[] {
  const results: Fingering[] = []

  for (const octave in fingeringsData) {
    const noteFingerings = fingeringsData[octave]
    if (noteFingerings[note] && noteFingerings[note].note === note) {
      results.push(noteFingerings[note])
    }
  }

  return results
}

// Get a note's fingerings filtered by key signature
export function getFilteredNotes(selectedKey: string) {
  const alteredNotes = KEY_SIGNATURES.find((k) => k.key === selectedKey)?.alteredNotes || {}

  // Get all notes in the selected key
  const keyNotes: string[] = []
  const noteOrder = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

  for (let i = 0; i < noteOrder.length; i++) {
    const note = noteOrder[i]
    const alterations = noteOrder.slice(i + 1)

    // Add note unless it's altered in the key
    if (!alteredNotes[note]) {
      keyNotes.push(note)
    }

    // Add altered notes
    alterations.forEach((alter) => {
      if (alteredNotes[alter]) {
        keyNotes.push(alteredNotes[alter])
      }
    })
  }

  // Filter our data to only include notes in the selected key
  const results = Object.keys(fingeringsData).map(octave => {
    const octNotes = fingeringsData[octave]
    const octNoteKeys = Object.keys(octNotes)
    const filteredNotes = octNoteKeys
      .filter(n => keyNotes.includes(n))
      .map(noteId => {
        const fingering = fingeringsData[octave][noteId]
        return {
          ...fingering,
          noteId: parseInt(noteId),
          octave: parseInt(octave),
        }
      })
    return { octave: parseInt(octave), notes: filteredNotes }
  }).filter(o => o.notes.length > 0)

  return results
}
