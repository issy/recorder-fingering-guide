import { getFilteredNotes } from '../data/keySignatures'
import { OctaveNoteMap } from './types'
import fingeringsData from '../data/fingeringsData'

const NOTE_ORDER = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const
const NOTE_INDEX: Record<string, number> = NOTE_ORDER.reduce((acc, note, idx) => ({ ...acc, [note]: idx }), {} as any)

interface Props {
  selectedKey: string
}

interface NoteDisplay {
  noteId: string
  noteChar: string
  octave: number
  opening: string
}

function FingeringChart({ selectedKey }: Props) {
  const filteredNotes = getFilteredNotes(selectedKey)

  // Sort by octave (descending), then by note char (ascending)
  const sortedNotes = filteredNotes.sort((a, b): number => {
    if (a.octave !== b.octave) {
      return b.octave - a.octave
    }
    const noteCharIndexA = NOTE_INDEX[a.noteChar]
    const noteCharIndexB = NOTE_INDEX[b.noteChar]
    return noteCharIndexA - noteCharIndexB
  })

  const FingeringCell = ({ noteId, opening }: { noteId: string; opening: string }) => {
    const isThumb = opening === 'open' || opening === '1'
    return (
      <div className="relative inline-block w-6 h-6 rounded-full" aria-label={`Fingering for note ${noteId}`}>
        {isThumb ? (
          <span className="bg-recorder-wood finger-thumb text-finger-index text-xs px-1 rounded-full border border-recorder-600">
            {opening === 'open' ? 'open' : opening}
          </span>
        ) : opening === 'open' ? (
          <span className="bg-recorder-50 ring-recorder-200 ring-2 border-recorder-300 rounded-full">
            open
          </span>
        ) : (
          <span className="bg-finger-index finger-white rounded-full border">
            {opening === '1' ? '1' : opening}
          </span>
        )}
      </div>
    )
  }

  return (
    <div className="fingering-chart">
      {sortedNotes.map((note: NoteDisplay) => {
        const noteId = note.noteId.toString()
        const noteFingerings = fingeringsData[noteId] || []
        const fingering = noteFingerings.find((f: any) => f.note === note.noteChar)

        return {
          noteId,
          noteChar: note.noteChar,
          octave: note.octave,
          opening: fingering ? (fingering.opening as string) : 'open',
        }
      })}
    </div>
  )
}

export default FingeringChart
