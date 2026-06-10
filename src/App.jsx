import { useState, useCallback } from 'react'
import data from './data/kalori.json'
import Reference from './components/Reference.jsx'
import WordMap from './components/WordMap.jsx'
import AddWord from './components/AddWord.jsx'

// App holds all mutable state so both tabs share the same data.
// On disk edits: Claude Code (or you) edits kalori.json directly.
// In-session edits: use the Add Word form; changes live until page reload
// unless you copy the updated JSON (Export button) and save it to disk.

export default function App() {
  const [words, setWords]   = useState(data.words)
  const [links, setLinks]   = useState(data.links)
  const [notes, setNotes]   = useState(data.notes ?? {})
  const [tab, setTab]       = useState('reference')
  const [showAdd, setShowAdd] = useState(false)

  const addWord = useCallback((word) => {
    setWords(prev => [...prev, word])
  }, [])

  const addLink = useCallback((link) => {
    setLinks(prev => [...prev, link])
  }, [])

  const deleteLink = useCallback((id) => {
    setLinks(prev => prev.filter(l => l.id !== id))
  }, [])

  const setNote = useCallback((wordId, text) => {
    setNotes(prev => ({ ...prev, [wordId]: text }))
  }, [])

  const updateWord = useCallback((updated) => {
    setWords(prev => prev.map(w => w.id === updated.id ? updated : w))
  }, [])

  const deleteWord = useCallback((wordId) => {
    setWords(prev => prev.filter(w => w.id !== wordId))
    setLinks(prev => prev.filter(l => l.source !== wordId && l.target !== wordId))
    setNotes(prev => { const n = { ...prev }; delete n[wordId]; return n })
  }, [])

  // Export current state as JSON for pasting back to disk
  const exportJSON = () => {
    const out = { ...data, words, links, notes }
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'kalori.json'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      {/* ── Top bar ── */}
      <header style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
        padding: '0.6rem 1.4rem',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-card)',
        flexShrink: 0,
      }}>
        <span className="cinzel gold" style={{ fontSize: '1.25rem', letterSpacing: '0.1em', marginRight: '0.5rem' }}>
          Kälori
        </span>

        {['reference', 'wordmap'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            background: 'none',
            border: 'none',
            borderBottom: tab === t ? '2px solid var(--gold)' : '2px solid transparent',
            color: tab === t ? 'var(--gold)' : 'var(--text-dim)',
            fontSize: '0.9rem',
            padding: '0.3rem 0.6rem',
            letterSpacing: '0.04em',
            transition: 'color 0.15s',
          }}>
            {t === 'reference' ? 'Reference' : 'Word Map'}
          </button>
        ))}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.6rem' }}>
          <Btn onClick={() => setShowAdd(p => !p)} highlight={showAdd}>
            {showAdd ? '✕ Close' : '+ Add word'}
          </Btn>
          <Btn onClick={exportJSON}>
            ↓ Export JSON
          </Btn>
        </div>
      </header>

      {/* ── Add word panel (slides in below header) ── */}
      {showAdd && (
        <AddWord
          categories={data.categories}
          onAdd={(w) => { addWord(w); setShowAdd(false) }}
          onClose={() => setShowAdd(false)}
          existingIds={words.map(w => w.id)}
        />
      )}

      {/* ── Tab content ── */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {tab === 'reference'
          ? <Reference data={data} words={words} notes={notes} />
          : <WordMap
              words={words}
              links={links}
              notes={notes}
              categories={data.categories}
              relationTypes={data.relationTypes}
              onAddLink={addLink}
              onDeleteLink={deleteLink}
              onSetNote={setNote}
              onUpdateWord={updateWord}
              onDeleteWord={deleteWord}
            />
        }
      </div>
    </div>
  )
}

function Btn({ onClick, children, highlight }) {
  return (
    <button onClick={onClick} style={{
      background: highlight ? 'var(--accent)' : 'none',
      border: '1px solid ' + (highlight ? 'var(--accent)' : 'var(--border-2)'),
      color: highlight ? '#e8e0d4' : 'var(--text-dim)',
      fontSize: '0.85rem',
      padding: '0.32rem 0.8rem',
      borderRadius: '3px',
      transition: 'all 0.15s',
    }}>
      {children}
    </button>
  )
}
