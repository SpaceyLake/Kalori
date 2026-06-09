import { useState } from 'react'

export default function AddWord({ categories, onAdd, onClose, existingIds }) {
  const [form, setForm] = useState({
    id: '', label: '', en: '', cat: 'core', builtFrom: '', note: '',
  })
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  // Auto-suggest id from label
  const handleLabel = (v) => {
    set('label', v)
    if (!form.id || form.id === slugify(form.label)) {
      set('id', slugify(v))
    }
  }

  const submit = () => {
    if (!form.label.trim()) return setError('Kälori word is required.')
    if (!form.en.trim())    return setError('English gloss is required.')
    if (!form.id.trim())    return setError('ID is required.')
    if (existingIds.includes(form.id)) return setError(`ID "${form.id}" already exists. Choose a unique ID.`)
    setError('')
    const word = { id: form.id, label: form.label, en: form.en, cat: form.cat }
    if (form.builtFrom.trim()) word.builtFrom = form.builtFrom.trim()
    if (form.note.trim())      word.note      = form.note.trim()
    onAdd(word)
  }

  return (
    <div style={{
      background: 'var(--bg-card)',
      borderBottom: '1px solid var(--border)',
      padding: '1rem 1.4rem',
      display: 'flex', flexWrap: 'wrap', gap: '0.9rem', alignItems: 'flex-end',
    }}>
      <Field label="Kälori word *">
        <input type="text" value={form.label} onChange={e => handleLabel(e.target.value)}
          placeholder="e.g. kävalu" style={{ width: 130 }} />
      </Field>

      <Field label="English gloss *">
        <input type="text" value={form.en} onChange={e => set('en', e.target.value)}
          placeholder="e.g. snow" style={{ width: 170 }} />
      </Field>

      <Field label="Category">
        <select value={form.cat} onChange={e => set('cat', e.target.value)} style={{ width: 130 }}>
          {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </Field>

      <Field label="Built from">
        <input type="text" value={form.builtFrom} onChange={e => set('builtFrom', e.target.value)}
          placeholder="e.g. kä- + va + lu" style={{ width: 190 }} />
      </Field>

      <Field label="Note">
        <input type="text" value={form.note} onChange={e => set('note', e.target.value)}
          placeholder="Optional etymology note" style={{ width: 220 }} />
      </Field>

      <Field label="ID (auto)">
        <input type="text" value={form.id} onChange={e => set('id', e.target.value)}
          placeholder="auto" style={{ width: 110, color: 'var(--text-dim)' }} />
      </Field>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {error && <span style={{ color: 'var(--red)', fontSize: '0.82rem' }}>{error}</span>}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={submit} style={{
            background: 'var(--accent)', border: '1px solid var(--accent)',
            color: '#e8e0d4', fontSize: '0.9rem', padding: '0.35rem 1rem', borderRadius: '3px',
          }}>Add word</button>
          <button onClick={onClose} style={{
            background: 'none', border: '1px solid var(--border-2)',
            color: 'var(--text-dim)', fontSize: '0.9rem', padding: '0.35rem 0.8rem', borderRadius: '3px',
          }}>Cancel</button>
        </div>
      </div>

      <p style={{ width: '100%', color: 'var(--text-faint)', fontSize: '0.82rem', marginTop: '-0.4rem' }}>
        * Required. To permanently save this word, export the JSON and replace <code style={{ color: 'var(--text-dim)' }}>src/data/kalori.json</code>.
      </p>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
      <label style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase',
        fontFamily: "'Cinzel', serif", color: 'var(--text-faint)' }}>
        {label}
      </label>
      {children}
    </div>
  )
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9äöüÄÖÜ]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')
}
