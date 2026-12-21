import { ChangeEvent } from 'react'
import { KeySignature } from '@types'

interface Props {
  selectedKey: KeySignature
  onSelectKey: (key: KeySignature) => void
}

function KeySignatureSelect({ selectedKey, onSelectKey }: Props) {
  const handleSelect = (event: ChangeEvent<HTMLInputElement>) => {
    onSelectKey(event.target.value)
  }

  return (
    <label className="key-signature-select">
      <span className="key-label">Key Signature:</span>
      <span className="key-select-indicator">
        Selected: {selectedKey}
      </span>
      <input
        type="text"
        value={selectedKey}
        onChange={handleSelect}
        className="key-select-input"
        aria-label="Select key signature"
      />
    </label>
  )
}

export default KeySignatureSelect
