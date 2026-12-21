import { useState } from 'react'
import './App.css'
import KeySignatureSelect from './components/KeySignatureSelect'
import FingeringChart from './components/FingeringChart'
import Header from './components/Header'

function App() {
  const [selectedKey, setSelectedKey] = useState('C')

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <section className="key-section">
          <h2>Select Key Signature</h2>
          <p className="key-hint">Choose the key you are playing in to see relevant notes</p>
          <KeySignatureSelect
            selectedKey={selectedKey}
            onSelectKey={setSelectedKey}
          />
        </section>
        <section className="fingering-section">
          <h2>Fingering Chart</h2>
          <p className="fingering-hint">Scroll to see all available notes</p>
          <FingeringChart selectedKey={selectedKey} />
        </section>
      </main>
    </div>
  )
}

export default App
