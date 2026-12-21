import { getFilteredNotes } from '@/data/keySignatures'
import { NoteChar, FingerOpening, Note } from '@/types'
import { fingeringsData } from '@/data/fingeringsData'

const NOTE_ORDER = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const
const NOTE_INDEX: Record<string, number> = NOTE_ORDER.reduce((acc, note, idx) => ({ ...acc, [note]: idx }), {} as Record<string, number>)

const OCTAVE_ORDER: Record<number, number> = { 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }

interface Props {
  selectedKey: string
}

function FingeringChart({ selectedKey }: Props) {
  const filteredNotes = getFilteredNotes(selectedKey)

  // Sort by octave (descending), then by note char (ascending)
  const sortedNotes = [...filteredNotes].sort((a, b): number => {
    const octaveDiff = b.octave - a.octave
    if (octaveDiff !== 0) return octaveDiff
    return NOTE_INDEX[a.note] - NOTE_INDEX[b.note]
  })

  return (
    <div className="fingering-chart">
      {sortedNotes.map((note, idx) => (
        <div key={note.noteId + note.octave + note.noteChar} className="fingering-card">
          <div className="fingering-card-header">
            <span className="note-name">{note.noteChar}</span>
            {note.octave === 4 && <span className="note-number">4</span>}
          </div>
          <div className="fingering-card-content">
            <div className="finger-thumb">
              <div className={`finger-hole finger-thumb-${note.opening}`} />
            </div>
            <div className="finger-hole">
              <div className={`finger-hole finger-${note.opening}`} />
            </div>
            <div className="finger-hole">
              <div className={`finger-hole finger-${note.opening}`} />
            </div>
            <div className="finger-hole">
              <div className={`finger-hole finger-${note.opening}`} />
            </div>
            <div className="finger-hole">
              <div className={`finger-hole finger-${note.opening}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default FingeringChart
