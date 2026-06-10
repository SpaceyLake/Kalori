import { useState, useEffect, useRef, useCallback } from 'react'
import * as d3 from 'd3'

export default function WordMap({
  words, links, notes, categories, relationTypes,
  onAddLink, onDeleteLink, onSetNote, onUpdateWord, onDeleteWord,
}) {
  const svgRef   = useRef(null)
  const simRef   = useRef(null)

  const [filter,     setFilter]     = useState('')
  const [catFilter,  setCatFilter]  = useState(null)
  const [linkMode,   setLinkMode]   = useState(false)
  const [linkSrc,    setLinkSrc]    = useState(null)
  const [pending,    setPending]    = useState(null)   // { src, tgt }
  const [relType,    setRelType]    = useState(relationTypes[0].id)
  const [panel,      setPanel]      = useState(null)   // word id
  const [noteEdit,   setNoteEdit]   = useState('')
  const [editing,    setEditing]    = useState(false)
  const [editForm,   setEditForm]   = useState({})
  const [tooltip,    setTooltip]    = useState(null)
  const [showLegend, setShowLegend] = useState(true)

  const catColor = Object.fromEntries(categories.map(c => [c.id, c.color]))

  // ── D3 ─────────────────────────────────────────────────────────────────────
  useEffect(() => {
    const el = svgRef.current
    if (!el) return
    const svg = d3.select(el)
    svg.selectAll('*').remove()

    const W = el.clientWidth  || 900
    const H = el.clientHeight || 660

    const g = svg.append('g')

    const zoom = d3.zoom().scaleExtent([0.1, 3])
      .on('zoom', e => g.attr('transform', e.transform))
    svg.call(zoom)

    // Arrow markers per relation type
    const defs = svg.append('defs')
    relationTypes.forEach(rt => {
      defs.append('marker')
        .attr('id', `arr-${rt.id}`)
        .attr('viewBox', '0 -4 8 8')
        .attr('refX', 20).attr('refY', 0)
        .attr('markerWidth', 5).attr('markerHeight', 5)
        .attr('orient', 'auto')
        .append('path').attr('d', 'M0,-4L8,0L0,4')
        .attr('fill', rt.color).attr('opacity', 0.7)
    })

    const visNodes = words.filter(w =>
      (!catFilter || w.cat === catFilter) &&
      (!filter || w.label.toLowerCase().includes(filter.toLowerCase()) ||
                  w.en.toLowerCase().includes(filter.toLowerCase()))
    )
    const visIds = new Set(visNodes.map(n => n.id))
    const visLinks = links.filter(l => visIds.has(l.source) && visIds.has(l.target))

    const prev = simRef.current
    const nodeData = visNodes.map(w => {
      const p = prev?.nodes().find(n => n.id === w.id)
      return p ? { ...w, x: p.x, y: p.y, vx: 0, vy: 0 }
               : { ...w, x: W / 2 + (Math.random() - 0.5) * 400, y: H / 2 + (Math.random() - 0.5) * 400 }
    })
    const linkData = visLinks.map(l => ({ ...l }))

    const sim = d3.forceSimulation(nodeData)
      .force('link',      d3.forceLink(linkData).id(d => d.id).distance(120).strength(0.3))
      .force('charge',    d3.forceManyBody().strength(-200))
      .force('center',    d3.forceCenter(W / 2, H / 2).strength(0.04))
      .force('collision', d3.forceCollide(30))
    simRef.current = sim

    // Links
    const linkEl = g.append('g').selectAll('line').data(linkData).join('line')
      .attr('stroke',         d => relationTypes.find(r => r.id === d.type)?.color ?? '#666')
      .attr('stroke-width',   1.5)
      .attr('stroke-opacity', 0.6)
      .attr('marker-end',     d => `url(#arr-${d.type})`)

    // Link labels
    const linkLbl = g.append('g').selectAll('text').data(linkData).join('text')
      .attr('fill',            d => relationTypes.find(r => r.id === d.type)?.color ?? '#888')
      .attr('font-size',       9)
      .attr('font-family',     "'Crimson Pro', serif")
      .attr('font-style',      'italic')
      .attr('text-anchor',     'middle')
      .attr('pointer-events',  'none')
      .text(d => relationTypes.find(r => r.id === d.type)?.label ?? '')

    // Nodes
    const nodeG = g.append('g').selectAll('g').data(nodeData).join('g')
      .attr('cursor', 'pointer')
      .call(d3.drag()
        .on('start', (e, d) => { if (!e.active) sim.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y })
        .on('drag',  (e, d) => { d.fx = e.x; d.fy = e.y })
        .on('end',   (e, d) => { if (!e.active) sim.alphaTarget(0); d.fx = null; d.fy = null })
      )
      .on('click', (e, d) => {
        e.stopPropagation()
        if (linkMode) {
          setLinkSrc(prev => {
            if (!prev) return d.id
            if (prev === d.id) return null
            const already = links.some(
              l => (l.source === prev && l.target === d.id) ||
                   (l.source === d.id && l.target === prev)
            )
            if (!already) setPending({ src: prev, tgt: d.id })
            return null
          })
        } else {
          setPanel(prev => prev === d.id ? null : d.id)
        }
      })
      .on('mouseenter', (e, d) => setTooltip({ id: d.id, x: e.clientX, y: e.clientY }))
      .on('mouseleave', () => setTooltip(null))

    nodeG.append('circle')
      .attr('r', 13)
      .attr('fill', d => (catColor[d.cat] ?? '#aaa') + '22')
      .attr('stroke', d => catColor[d.cat] ?? '#aaa')
      .attr('stroke-width', d => linkSrc === d.id ? 2.5 : 1.5)
      .attr('stroke-opacity', 0.85)

    nodeG.append('text')
      .attr('text-anchor', 'middle').attr('dy', '0.35em')
      .attr('font-family', "'Crimson Pro', serif")
      .attr('font-size', 11).attr('font-style', 'italic')
      .attr('fill', d => catColor[d.cat] ?? '#c4c0ba')
      .attr('pointer-events', 'none')
      .text(d => d.label)

    sim.on('tick', () => {
      linkEl
        .attr('x1', d => d.source.x).attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x).attr('y2', d => d.target.y)
      linkLbl
        .attr('x', d => (d.source.x + d.target.x) / 2)
        .attr('y', d => (d.source.y + d.target.y) / 2 - 7)
      nodeG.attr('transform', d => `translate(${d.x},${d.y})`)
    })

    return () => sim.stop()
  }, [words, links, filter, catFilter, linkSrc])

  // Reset edit state when the selected word changes
  useEffect(() => { setEditing(false) }, [panel])

  // ── Helpers ─────────────────────────────────────────────────────────────────
  const confirmLink = () => {
    if (!pending) return
    onAddLink({ id: `lk${Date.now()}`, source: pending.src, target: pending.tgt, type: relType })
    setPending(null)
  }

  const panelWord   = panel ? words.find(w => w.id === panel) : null
  const panelLinks  = panel ? links.filter(l => l.source === panel || l.target === panel) : []

  const saveNote = () => {
    onSetNote(panel, noteEdit)
  }

  const startEdit = () => {
    setEditForm({
      label:     panelWord.label,
      en:        panelWord.en,
      cat:       panelWord.cat,
      builtFrom: panelWord.builtFrom ?? '',
    })
    setEditing(true)
  }

  const saveEdit = () => {
    if (!editForm.label.trim() || !editForm.en.trim()) return
    const updated = { ...panelWord, label: editForm.label.trim(), en: editForm.en.trim(), cat: editForm.cat }
    if (editForm.builtFrom.trim()) updated.builtFrom = editForm.builtFrom.trim()
    else delete updated.builtFrom
    onUpdateWord(updated)
    setEditing(false)
  }

  const setField = (k, v) => setEditForm(f => ({ ...f, [k]: v }))

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>

      {/* Graph area */}
      <div style={{ flex: 1, position: 'relative' }}>
        {/* Toolbar */}
        <div style={{
          position: 'absolute', top: '1rem', left: '1rem', right: panelWord ? 272 : '1rem',
          display: 'flex', gap: '0.6rem', flexWrap: 'wrap', zIndex: 10,
        }}>
          <input
            type="search"
            placeholder="Search words…"
            value={filter}
            onChange={e => setFilter(e.target.value)}
            style={{ width: 150 }}
          />
          <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
            {categories.map(c => (
              <button key={c.id} onClick={() => setCatFilter(p => p === c.id ? null : c.id)}
                style={{
                  background: catFilter === c.id ? c.color : 'var(--bg-card)',
                  border: '1px solid ' + (catFilter === c.id ? c.color : 'var(--border-2)'),
                  color: catFilter === c.id ? '#0b0f16' : 'var(--text-dim)',
                  fontSize: '0.75rem', padding: '0.22rem 0.55rem', borderRadius: 3,
                  fontWeight: catFilter === c.id ? 700 : 400,
                  transition: 'all 0.12s',
                }}>
                {c.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => { setLinkMode(p => !p); setLinkSrc(null) }}
            style={{
              marginLeft: 'auto',
              background: linkMode ? 'var(--accent)' : 'var(--bg-card)',
              border: '1px solid ' + (linkMode ? 'var(--accent)' : 'var(--border-2)'),
              color: linkMode ? '#e8e0d4' : 'var(--blue)',
              fontSize: '0.85rem', padding: '0.3rem 0.8rem', borderRadius: 3,
              transition: 'all 0.15s',
            }}>
            {linkMode ? '✕ Cancel' : '+ Connect words'}
          </button>
        </div>

        {/* Link mode hint */}
        {linkMode && (
          <div style={{
            position: 'absolute', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)',
            background: '#1e253599', border: '1px solid var(--accent)',
            borderRadius: 4, padding: '0.5rem 1.2rem', fontSize: '0.85rem', color: 'var(--blue)',
            backdropFilter: 'blur(4px)', pointerEvents: 'none', zIndex: 10, whiteSpace: 'nowrap',
          }}>
            {linkSrc
              ? `"${words.find(w => w.id === linkSrc)?.label}" — now click the second word`
              : 'Click the first word to start a connection'}
          </div>
        )}

        {/* Legend */}
        <div style={{
          position: 'absolute', bottom: '1rem', left: '1rem',
          background: 'var(--bg-card)cc', border: '1px solid var(--border)',
          borderRadius: 4, padding: '0.7rem 0.9rem', fontSize: '0.8rem',
          backdropFilter: 'blur(4px)', zIndex: 10,
        }}>
          <button onClick={() => setShowLegend(p => !p)} style={{
            background: 'none', border: 'none', color: 'var(--text-faint)',
            fontSize: '0.72rem', fontFamily: "'Cinzel',serif", letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>
            {showLegend ? '▾ Legend' : '▸ Legend'}
          </button>
          {showLegend && <>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-faint)', fontFamily: "'Cinzel',serif", letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0.5rem 0 0.3rem' }}>Connections</div>
            {relationTypes.map(rt => (
              <div key={rt.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.2rem 0', color: 'var(--text-mid)' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: rt.color, display: 'inline-block', flexShrink: 0 }} />
                {rt.label}
              </div>
            ))}
          </>}
        </div>

        <svg ref={svgRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>

      {/* Info panel */}
      <div style={{
        width: 260, flexShrink: 0,
        borderLeft: '1px solid var(--border)', background: 'var(--bg-card)',
        overflowY: 'auto', padding: '1.3rem',
      }}>
        {panelWord ? (
          <>
            {editing ? (
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                  <span style={{ fontFamily: "'Cinzel',serif", fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>Edit word</span>
                  <button onClick={() => setEditing(false)} style={{ background: 'none', border: 'none', color: 'var(--text-faint)', fontSize: '1rem', cursor: 'pointer' }}>✕</button>
                </div>
                <PanelField label="Kälori word">
                  <input value={editForm.label} onChange={e => setField('label', e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && saveEdit()}
                    style={{ width: '100%', boxSizing: 'border-box' }} />
                </PanelField>
                <PanelField label="English meaning">
                  <input value={editForm.en} onChange={e => setField('en', e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && saveEdit()}
                    style={{ width: '100%', boxSizing: 'border-box' }} />
                </PanelField>
                <PanelField label="Category">
                  <select value={editForm.cat} onChange={e => setField('cat', e.target.value)}
                    style={{ width: '100%', boxSizing: 'border-box' }}>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </PanelField>
                <PanelField label="Built from">
                  <input value={editForm.builtFrom} onChange={e => setField('builtFrom', e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && saveEdit()}
                    placeholder="e.g. kä- + va + lu"
                    style={{ width: '100%', boxSizing: 'border-box' }} />
                </PanelField>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.7rem' }}>
                  <button onClick={saveEdit} style={{
                    background: 'var(--accent)', border: '1px solid var(--accent)',
                    color: '#e8e0d4', fontSize: '0.82rem', padding: '0.3rem 0.8rem', borderRadius: 3, cursor: 'pointer',
                  }}>Save</button>
                  <button onClick={() => setEditing(false)} style={{
                    background: 'none', border: '1px solid var(--border-2)',
                    color: 'var(--text-dim)', fontSize: '0.82rem', padding: '0.3rem 0.7rem', borderRadius: 3, cursor: 'pointer',
                  }}>Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.2rem' }}>
                  <span style={{ fontStyle: 'italic', fontSize: '1.7rem', color: 'var(--gold)' }}>{panelWord.label}</span>
                  <div style={{ display: 'flex', gap: '0.2rem' }}>
                    <button onClick={startEdit} title="Edit word" style={{ background: 'none', border: 'none', color: 'var(--text-faint)', fontSize: '0.95rem', cursor: 'pointer', padding: '0.1rem 0.3rem' }}>✎</button>
                    <button onClick={() => setPanel(null)} style={{ background: 'none', border: 'none', color: 'var(--text-faint)', fontSize: '1rem', cursor: 'pointer' }}>✕</button>
                  </div>
                </div>
                <div style={{ color: 'var(--text-dim)', fontSize: '0.95rem', marginBottom: '0.8rem' }}>{panelWord.en}</div>
                <span style={{
                  display: 'inline-block', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                  fontFamily: "'Cinzel',serif", padding: '0.2rem 0.5rem', borderRadius: 2, marginBottom: '1rem',
                  background: (catColor[panelWord.cat] ?? '#aaa') + '22',
                  color: catColor[panelWord.cat] ?? '#aaa',
                  border: '1px solid ' + (catColor[panelWord.cat] ?? '#aaa') + '55',
                }}>{panelWord.cat}</span>
                {panelWord.builtFrom && (
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '1rem', fontStyle: 'italic' }}>
                    Built from: {panelWord.builtFrom}
                  </div>
                )}
              </>
            )}

            <SectionLabel>Connections ({panelLinks.length})</SectionLabel>
            {panelLinks.length === 0
              ? <p style={{ color: 'var(--text-faint)', fontSize: '0.88rem', fontStyle: 'italic', marginBottom: '1rem' }}>None yet.</p>
              : <ul style={{ listStyle: 'none', marginBottom: '1rem' }}>
                  {panelLinks.map(l => {
                    const otherId = l.source === panelWord.id ? l.target : l.source
                    const other = words.find(w => w.id === otherId)
                    const rt = relationTypes.find(r => r.id === l.type)
                    return (
                      <li key={l.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0', borderBottom: '1px solid var(--border)', fontSize: '0.9rem' }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: rt?.color, display: 'inline-block', flexShrink: 0 }} />
                        <span
                          style={{ fontStyle: 'italic', color: catColor[other?.cat] ?? 'var(--gold)', cursor: 'pointer' }}
                          onClick={() => setPanel(otherId)}
                        >{other?.label}</span>
                        <span style={{ fontSize: '0.75rem', color: rt?.color ?? '#888' }}>({rt?.label})</span>
                        <button onClick={() => onDeleteLink(l.id)}
                          style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--text-faint)', fontSize: '0.8rem', cursor: 'pointer' }}
                          title="Remove">✕</button>
                      </li>
                    )
                  })}
                </ul>
            }

            <SectionLabel>Notes</SectionLabel>
            <textarea
              rows={4}
              value={noteEdit || notes[panelWord.id] || ''}
              placeholder="Etymology, morphemes, usage…"
              onChange={e => setNoteEdit(e.target.value)}
              onFocus={() => setNoteEdit(notes[panelWord.id] ?? '')}
              style={{ width: '100%', resize: 'none', lineHeight: 1.5, fontSize: '0.9rem', padding: '0.5rem' }}
            />
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.4rem' }}>
              <button onClick={saveNote} style={{
                background: 'none', border: '1px solid var(--border-2)', color: 'var(--text-dim)',
                fontSize: '0.82rem', padding: '0.3rem 0.7rem', borderRadius: 3,
              }}>Save note</button>
              <button onClick={() => { onDeleteWord(panelWord.id); setPanel(null) }} style={{
                marginLeft: 'auto', background: 'none', border: '1px solid var(--border-2)',
                color: 'var(--red)', fontSize: '0.82rem', padding: '0.3rem 0.7rem', borderRadius: 3,
              }} title="Remove this word from the lexicon">Delete word</button>
            </div>
          </>
        ) : (
          <>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-faint)', marginBottom: '1rem' }}>Word Map</div>
            <p style={{ color: 'var(--text-faint)', fontSize: '0.88rem', fontStyle: 'italic', lineHeight: 1.6 }}>
              Click any word to view details, connections, and notes.<br /><br />
              Use <strong style={{ color: 'var(--blue)' }}>+ Connect words</strong> to draw relationships.
            </p>
            <SectionLabel style={{ marginTop: '1.5rem' }}>Stats</SectionLabel>
            <div style={{ color: 'var(--text-dim)', fontSize: '0.88rem', lineHeight: 2 }}>
              <div>{words.length} words</div>
              <div>{links.length} connections</div>
              <div>{Object.values(notes).filter(Boolean).length} annotated</div>
            </div>
          </>
        )}
      </div>

      {/* Link type modal */}
      {pending && (
        <div style={{
          position: 'fixed', inset: 0, background: '#00000088',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
        }} onClick={() => setPending(null)}>
          <div style={{
            background: 'var(--bg-inset)', border: '1px solid var(--border-2)',
            borderRadius: 6, padding: '1.5rem', minWidth: 300,
          }} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem' }}>New Connection</div>
            <div style={{ fontStyle: 'italic', color: 'var(--gold)', fontSize: '1.15rem', marginBottom: '1.2rem' }}>
              {words.find(w => w.id === pending.src)?.label} ↔ {words.find(w => w.id === pending.tgt)?.label}
            </div>
            {relationTypes.map(rt => (
              <div key={rt.id} onClick={() => setRelType(rt.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.7rem',
                  padding: '0.45rem 0.6rem', borderRadius: 3, cursor: 'pointer',
                  background: relType === rt.id ? 'var(--bg-card)' : 'none',
                  fontSize: '0.9rem',
                }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: rt.color, display: 'inline-block', flexShrink: 0 }} />
                <span style={{ color: rt.color, fontWeight: relType === rt.id ? 600 : 400 }}>{rt.label}</span>
                <span style={{ color: 'var(--text-faint)', fontSize: '0.8rem' }}>— {rt.desc}</span>
              </div>
            ))}
            <div style={{ display: 'flex', gap: '0.7rem', marginTop: '1.2rem', justifyContent: 'flex-end' }}>
              <button onClick={() => setPending(null)} style={{ background: 'none', border: '1px solid var(--border-2)', color: 'var(--text-dim)', fontSize: '0.9rem', padding: '0.4rem 1rem', borderRadius: 3 }}>Cancel</button>
              <button onClick={confirmLink} style={{ background: 'var(--accent)', border: '1px solid var(--accent)', color: '#e8e0d4', fontSize: '0.9rem', padding: '0.4rem 1rem', borderRadius: 3 }}>Connect</button>
            </div>
          </div>
        </div>
      )}

      {/* Tooltip */}
      {tooltip && (() => {
        const w = words.find(x => x.id === tooltip.id)
        return w ? (
          <div style={{
            position: 'fixed', left: tooltip.x + 14, top: tooltip.y - 10,
            background: 'var(--bg-inset)', border: '1px solid var(--border-2)',
            borderRadius: 3, padding: '0.3rem 0.6rem', fontSize: '0.82rem',
            pointerEvents: 'none', color: 'var(--text-mid)', zIndex: 200, whiteSpace: 'nowrap',
          }}>
            <span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>{w.label}</span>
            {' — '}{w.en}
          </div>
        ) : null
      })()}
    </div>
  )
}

const SectionLabel = ({ children }) => (
  <div style={{
    fontFamily: "'Cinzel',serif", fontSize: '0.68rem', letterSpacing: '0.1em',
    textTransform: 'uppercase', color: 'var(--text-faint)', margin: '1rem 0 0.4rem',
  }}>{children}</div>
)

const PanelField = ({ label, children }) => (
  <div style={{ marginBottom: '0.5rem' }}>
    <label style={{
      display: 'block', fontSize: '0.65rem', letterSpacing: '0.1em',
      textTransform: 'uppercase', fontFamily: "'Cinzel',serif",
      color: 'var(--text-faint)', marginBottom: '0.2rem',
    }}>{label}</label>
    {children}
  </div>
)
