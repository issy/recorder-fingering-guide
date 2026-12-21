// Key signature data for recorder
// Maps key signatures to altered notes
// When a key is selected, notes in the "altered" set will be filtered out

export interface KeySignatureData {
  key: string
  description: string
  alteredNotes: Record<string, string>
}

export const KEY_SIGNATURES: KeySignatureData[] = [
  {
    key: 'C',
    description: 'No sharps or flats',
    alteredNotes: {
      E: 'E',
      F: 'F',
      G: 'G',
      A: 'A',
      B: 'B',
    },
  },
  {
    key: 'G',
    description: 'One sharp',
    alteredNotes: {
      F: 'F#',
      E: 'E',
      G: 'G',
      A: 'A',
      B: 'B',
    },
  },
  {
    key: 'D',
    description: 'Two sharps',
    alteredNotes: {
      E: 'E#',
      F: 'F',
      G: 'G#',
      A: 'A',
      B: 'B',
    },
  },
  {
    key: 'A',
    description: 'Three sharps',
    alteredNotes: {
      E: 'E#',
      F: 'F#',
      G: 'G#',
      A: 'A',
      B: 'B',
    },
  },
  {
    key: 'E',
    description: 'Four sharps',
    alteredNotes: {
      E: 'E#',
      F: 'F#',
      G: 'G#',
      A: 'A#',
      B: 'B',
    },
  },
  {
    key: 'Bb',
    description: 'Two flats',
    alteredNotes: {
      E: 'E',
      F: 'F',
      G: 'Gb',
      A: 'A',
      B: 'Bb',
    },
  },
  {
    key: 'Eb',
    description: 'Three flats',
    alteredNotes: {
      E: 'Eb',
      F: 'F',
      G: 'Gb',
      A: 'A',
      B: 'Bb',
    },
  },
  {
    key: 'Ab',
    description: 'Four flats',
    alteredNotes: {
      E: 'Eb',
      F: 'Fb',
      G: 'Gb',
      A: 'Ab',
      B: 'Bb',
    },
  },
  {
    key: 'Db',
    description: 'Five flats',
    alteredNotes: {
      E: 'Eb',
      F: 'Fb',
      G: 'Gb',
      A: 'Ab',
      B: 'Bb',
    },
  },
  {
    key: 'Gb',
    description: 'Six flats',
    alteredNotes: {
      E: 'Eb',
      F: 'Fb',
      G: 'Gb',
      A: 'Ab',
      B: 'Bb',
    },
  },
  {
    key: 'Cb',
    description: 'Seven flats',
    alteredNotes: {
      E: 'Eb',
      F: 'Fb',
      G: 'Gb',
      A: 'Ab',
      B: 'Bb',
    },
  },
]

export function getAlteredNotes(key: string): Record<string, string> {
  return KEY_SIGNATURES.find((k) => k.key === key)?.alteredNotes || {}
}
