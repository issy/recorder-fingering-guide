import { ChangeEvent, useState } from 'react'
import { KEY_SIGNATURES } from '../data/keySignatures'
import { NoteChar } from '../data/types'

const KEY_SIGNATURE_OPTIONS: { key: string; label: string; description: string }[] = [
  { key: 'C', label: 'C', description: 'No sharps or flats (default)' },
  { key: 'G', label: 'G', description: '1 sharp' },
  { key: 'D', label: 'D', description: '2 sharps' },
  { key: 'A', label: 'A', description: '3 sharps' },
  { key: 'E', label: 'E', description: '4 sharps' },
  { key: 'F', label: 'F', description: '1 flat' },
  { key: 'Bb', label: 'Bb', description: '2 flats' },
  { key: 'Eb', label: 'Eb', description: '3 flats' },
  { key: 'Ab', label: 'Ab', description: '4 flats' },
  { key: 'Db', label: 'Db', description: '5 flats' },
  { key: 'Gb', label: 'Gb', description: '6 flats' },
  { key: 'Cb', label: 'Cb', description: '7 flats' },
]

interface Props {
  selectedKey: string
  onSelectKey: (key: string) => void
}

function KeySignatureSelect({ selectedKey, onSelectKey }: Props) {
  const handleSelect = (event: ChangeEvent<HTMLSelectElement>) => {
    onSelectKey(event.target.value)
  }

  return (
    <div className="key-signature-select">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Key Signature
        </span>
      </div>
      <select
        value={selectedKey}
        onChange={handleSelect}
        className="key-select-input p-2 rounded-lg border-recorder-200 bg-recorder-50 dark:bg-recorder-900 dark:border-recorder-700 dark:text-recorder-100"
        aria-label="Select key signature"
      >
        {KEY_SIGNATURE_OPTIONS.map((option) => (
          <option key={option.key} value={option.key}>
            {option.label} {option.description}
          </option>
        ))}
      </select>
    </div>
  )
}

export default KeySignatureSelect
