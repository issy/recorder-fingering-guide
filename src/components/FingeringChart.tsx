import FingeringsData from '@data/fingeringsData'
import { Note, KeySignature } from '@types'

interface Props {
  selectedKey: KeySignature
}

function FingeringChart({ selectedKey }: Props) {
  const filteredNotes = FingeringsData.getFilteredNotes(selectedKey)
  const sortedNotes = filteredNotes.sort((a, b) =>
    a.octave !== b.octave ? b.octave - a.octave : a.noteChar < b.noteChar ? -1 : 1
  )

  return (
    <div className="fingering-chart">
      {sortedNotes.map((note) => (
        <div key={note.noteId} className="fingering-card">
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
