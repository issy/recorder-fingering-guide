import { getFilteredNotes, KEY_SIGNATURES } from '@/data/keySignatures'
import { Note, Octave, FingerOpening, KeySignature, NoteChar } from '@/types'

interface Props {
  selectedKey: KeySignature
}

interface NoteDisplay {
  noteId: string
  noteChar: NoteChar
  octave: number
  opening: FingerOpening
}

function FingeringChart({ selectedKey }: Props) {
  const filteredNotes = getFilteredNotes(selectedKey)

  // Sort by octave (descending), then by note char (ascending)
  const sortedNotes = filteredNotes.sort((a, b): number => {
    if (a.octave !== b.octave) {
      return b.octave - a.octave
    }
    const noteCharIndexA = (a.noteChar as unknown as Record<string, number>).[a.noteChar]
    const noteCharIndexB = (b.noteChar as unknown as Record<string, number>)[b.noteChar]
    return noteCharIndexA - noteCharIndexB
  })

  const FingeringCell = ({ noteId, opening }: { noteId: string; opening: FingerOpening }) => {
    const isThumb = opening === 'open' || opening === '1'
    return (
      <div
        className={`
          relative inline-block w-6 h-6 rounded-full
          ${isThumb
            ? 'bg-recorder-wood finger-thumb'
            : opening === 'open'
              ? 'bg-recorder-50 ring-recorder-200 ring-2'
              : 'bg-finger-index finger-white'
          }
          ${opening === 'open' ? 'border-recorder-400' : ''}
        `}
      >
        {opening !== 'open' && (
          <span className="absolute inset-0 flex items-center justify-center text-[8px] font-semibold">
            {opening === '1' ? '👤' : opening}
          </span>
        )}
      </div>
    )
  }

  return (
    <div className="fingering-chart">
      {sortedNotes.map((note): NoteDisplay => {
        const fingeringData = fingeringsData[note.noteId]
        const fingering = fingeringData.find(f => f.note === note.noteChar)
        return {
          noteId: note.noteId.toString(),
          noteChar: note.noteChar,
          octave: note.octave,
          opening: fingering ? (fingering.opening as FingerOpening) : 'open',
        }
      })}
    </div>
  )
}

export default FingeringChart
