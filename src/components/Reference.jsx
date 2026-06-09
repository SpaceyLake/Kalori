import { useState } from 'react'

const T = ({ children }) => (
  <span style={{ fontStyle: 'italic', color: 'var(--gold)', fontSize: '1.05em' }}>{children}</span>
)

const RuleBox = ({ title, children }) => (
  <div style={{
    background: 'var(--bg-inset)', border: '1px solid var(--border-2)',
    borderLeft: '3px solid var(--accent)', borderRadius: 4,
    padding: '1.2rem 1.5rem', margin: '1.5rem 0',
  }}>
    {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
    {children}
  </div>
)

const Note = ({ children, placeholder }) => (
  <p style={{
    fontStyle: 'italic', color: 'var(--text-dim)', fontSize: '0.95rem',
    ...(placeholder ? {
      background: 'var(--bg-inset)', border: '1px dashed var(--border-2)',
      borderRadius: 4, padding: '1rem 1.5rem', display: 'block', marginBottom: '1.5rem',
    } : {}),
  }}>{children}</p>
)

const DataTable = ({ headers, rows }) => (
  <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem', fontSize: '1rem' }}>
    <thead>
      <tr>{headers.map(h => (
        <th key={h} style={{
          fontFamily: "'Cinzel', serif", fontSize: '0.72rem', letterSpacing: '0.1em',
          textTransform: 'uppercase', color: 'var(--text-faint)',
          padding: '0.5rem 0.8rem', borderBottom: '1px solid var(--border-2)',
          textAlign: 'left', fontWeight: 400,
        }}>{h}</th>
      ))}</tr>
    </thead>
    <tbody>
      {rows.map((row, i) => (
        <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
          {row.map((cell, j) => (
            <td key={j} style={{
              padding: '0.55rem 0.8rem',
              color: j === 1 ? 'var(--gold)' : j === 2 ? 'var(--text-dim)' : 'var(--text-mid)',
              fontStyle: j === 1 ? 'italic' : 'normal',
              fontSize: j === 2 ? '0.9rem' : '1rem',
            }}>{cell}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)

const Sh3 = ({ children }) => (
  <h3 style={{
    fontFamily: "'Cinzel', serif", fontSize: '0.85rem', fontWeight: 600,
    letterSpacing: '0.12em', color: '#8a9ab5', textTransform: 'uppercase',
    margin: '2rem 0 0.8rem',
  }}>{children}</h3>
)

// ── Section components ────────────────────────────────────────────────────────

function Overview({ data }) {
  const meta = [
    ['Name', data.meta.name], ['Sound', data.meta.sound],
    ['Inspiration', data.meta.inspiration], ['Culture', data.meta.culture],
    ['Word Order', data.meta.wordOrder], ['Complexity', data.meta.complexity],
  ]
  const greetings = [
    ['cho','hello (one)'],['choli','hello (group)'],['chovo','goodbye (one)'],
    ['cholivo','goodbye (group)'],['chä','yes'],['echä','no'],
  ]
  return (
    <div>
      <p style={{ fontSize: '1.15rem', color: '#8a9ab5', fontStyle: 'italic', marginBottom: '2rem' }}>
        {data.meta.tagline}
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.8rem', marginBottom: '2rem' }}>
        {meta.map(([l, v]) => (
          <div key={l} style={{ background: 'var(--bg-inset)', border: '1px solid var(--border-2)', borderRadius: 4, padding: '0.8rem 1rem' }}>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>{l}</div>
            <div style={{ fontSize: '1rem', color: 'var(--text-mid)' }}>{v}</div>
          </div>
        ))}
      </div>
      <Sh3>First Words</Sh3>
      {greetings.map(([w, m]) => (
        <div key={w} style={{ display: 'flex', alignItems: 'baseline', gap: '1.5rem', padding: '0.6rem 0', borderBottom: '1px solid var(--border)' }}>
          <T>{w}</T><span style={{ color: 'var(--text-dim)', fontSize: '1rem' }}>{m}</span>
        </div>
      ))}
    </div>
  )
}

function Phonology({ data }) {
  const vowelRows = data.phonology.vowels.map(v => [v.symbol, v.ipa, v.like])
  const consRows  = data.phonology.consonants.map(c => [c.symbol, c.ipa, c.like])
  return (
    <div>
      <Sh3>Vowels</Sh3>
      <DataTable headers={['Symbol','Sound','Like…']} rows={vowelRows} />
      <Sh3>Consonants</Sh3>
      <DataTable headers={['Symbol','Sound','Like…']} rows={consRows} />
      <RuleBox title="Phonotactics">
        <p style={{ color: 'var(--text-mid)', lineHeight: 1.7 }}>
          All syllables follow <strong>CV</strong> (consonant + vowel) or <strong>V</strong> (vowel alone) structure.
          Every syllable ends in a vowel. No consonant clusters.
        </p>
        <p style={{ fontSize: '1rem', color: '#8a9ab5', marginTop: '0.5rem' }}>
          ✓ <T>kä·lo·ri</T> &nbsp;✓ <T>me·no</T> &nbsp;✗ stravn &nbsp;✗ krolt
        </p>
      </RuleBox>
    </div>
  )
}

function Grammar() {
  const conjRows = [
    ['I','-a','mäna'], ['You','-e','mäne'], ['He / She / It','-i','mäni'],
    ['We','-la','mänla'], ['You (many)','-le','mänle'], ['They','-li','mänli'],
  ]
  const tenseRows = [
    ['Present','(none)','mäna','I eat'],
    ['Past','va','va mäna','I ate'],
    ['Future','so','so mäna','I will eat'],
  ]
  const nounRows = [
    ['Root (indefinite)','tilo','child / a child'],
    ['Definite','atilo','the child'],
    ['Plural','tiloli','children'],
    ['Definite plural','atiloli','the children'],
  ]
  const negRows = [
    ['mäna','emäna','I don\'t eat'],
    ['teva','eteva','I don\'t see'],
    ['venla','evenla','we don\'t come'],
    ['va mäna','va emäna','I didn\'t eat'],
    ['so teva','so eteva','I won\'t see'],
  ]
  return (
    <div>
      <RuleBox title="Word Order">
        <p style={{ color: 'var(--text-mid)' }}><strong>SVO</strong> — Subject · Verb · Object</p>
        <p style={{ fontSize: '1rem', color: '#8a9ab5', marginTop: '0.5rem' }}>
          <T>Ma teva no</T> — I see him/her
        </p>
      </RuleBox>
      <Sh3>Nouns</Sh3>
      <ul style={{ listStyle: "none", padding: 0, margin: "0.5rem 0 1rem" }}>
        {["No grammatical gender — all nouns treated the same", "No case marking — word order signals grammatical role", "Definite form by adding prefix a- to the noun", "Plural formed by adding suffix -li to the noun", "Definite plural combines both: a- + root + -li"].map(t => (
          <li key={t} style={{ padding: "0.4rem 0 0.4rem 1.2rem", color: "#b8b4ae", fontSize: "1.05rem", position: "relative" }}>
            <span style={{ position: "absolute", left: 0, color: "#4a5568" }}>—</span>{t}
          </li>
        ))}
      </ul>
      <DataTable headers={['Form','Example','Meaning']} rows={nounRows} />
      <Sh3>Tense</Sh3>
      <DataTable headers={['Tense','Particle','Example','Meaning']} rows={tenseRows} />
      <Sh3>Verb Conjugation</Sh3>
      <p style={{ color: 'var(--text-mid)', lineHeight: 1.7, marginBottom: '0.8rem' }}>
        Verbs conjugate by changing their final vowel. The base (infinitive) form ends in <T>-o</T>.
      </p>
      <DataTable headers={['Person','Ending','Example (mäno)']} rows={conjRows} />
      <RuleBox title="Subject Dropping">
        <p style={{ color: 'var(--text-mid)' }}>
          Both forms are equally correct. Including the subject is more <strong>formal or emphatic</strong>; omitting it is casual and intimate.
        </p>
        <p style={{ fontSize: '1rem', color: '#8a9ab5', marginTop: '0.5rem' }}>
          <T>mäna</T> — I eat (casual)<br /><T>ma mäna</T> — I eat (formal / emphatic)
        </p>
      </RuleBox>
      <Sh3>Negation</Sh3>
      <p style={{ color: 'var(--text-mid)', lineHeight: 1.7, marginBottom: '0.8rem' }}>
        Negation is formed by adding the prefix <T>e-</T> to the verb.
      </p>
      <DataTable headers={['Positive','Negative','Meaning']} rows={negRows} />
      <RuleBox title="e- as a General Negation Prefix">
        <p style={{ color: "#b8b4ae" }}>The prefix <T>e-</T> is not limited to verbs — it can negate other words too, most naturally prepositions.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem" }}><T>mäto</T> (with) → <T>emäto</T> (without)</p>
        <Note>If a verb root begins with a vowel, insert a soft -r- buffer: er- + root.</Note>
      </RuleBox>
      
      <Sh3>The Fading Suffix -ru</Sh3>
      <p style={{ color: "#b8b4ae", lineHeight: 1.7, marginBottom: "0.8rem" }}>The suffix <T>-ru</T> attaches after the conjugation vowel to express the fading, ending, or dying out of something. It works on verbs, emotions, and noun-turned-verbs alike. The infinitive uses <T>-oru</T>.</p>
      <RuleBox title="Structure">
        <p style={{ color: "#b8b4ae" }}>stem + conjugation vowel + <T>ru</T></p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>lävoru</T> — to fall out of love (infinitive)<br />
          <T>lävaru</T> — I am falling out of love<br />
          <T>läveru</T> — you are falling out of love<br />
          <T>läviru</T> — he/she is falling out of love<br />
          <T>lävlaru</T> — we are falling out of love
        </p>
      </RuleBox>
      <Sh3>The Emerging Suffix -ji</Sh3>
      <p style={{ color: "#b8b4ae", lineHeight: 1.7, marginBottom: "0.8rem" }}>The suffix <T>-ji</T> attaches after the conjugation vowel to express beginning, emerging, or growing. It is the counterpart to <T>-ru</T>. The infinitive uses <T>-oji</T>.</p>
      <RuleBox title="Structure">
        <p style={{ color: "#b8b4ae" }}>stem + conjugation vowel + <T>ji</T></p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>lävoji</T> — to fall in love (infinitive)<br />
          <T>lävaji</T> — I am falling in love<br />
          <T>läveji</T> — you are falling in love<br />
          <T>läviji</T> — he/she is falling in love<br />
          <T>lävlaji</T> — we are falling in love
        </p>
      </RuleBox>
      <RuleBox title="-ji and -ru as a pair">
        <p style={{ color: "#b8b4ae" }}>Together the two suffixes express the full cycle of any state or phenomenon.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>sovaji</T> — the sun is rising &nbsp;&nbsp;<T>sovaru</T> — the sun is setting<br />
          <T>väniji</T> — the fire is kindling &nbsp;&nbsp;<T>väniru</T> — the fire is going out<br />
          <T>kävaji</T> — ice is forming &nbsp;&nbsp;<T>kävaru</T> — ice is melting<br />
          <T>lävaji</T> — I am falling in love &nbsp;&nbsp;<T>lävaru</T> — I am falling out of love<br />
          <T>morunuji</T> — sorrow is rising &nbsp;&nbsp;<T>morunaru</T> — sorrow is fading<br />
          <T>levoji</T> — a tree is sprouting &nbsp;&nbsp;<T>levoru</T> — a tree is dying<br />
          <T>woränaji</T> — the wind is picking up &nbsp;&nbsp;<T>woränaru</T> — the wind is dying down
        </p>
      </RuleBox>
    </div>
  )
}

function Lexicon({ words, notes }) {
  const byCat = (cat) => words.filter(w => w.cat === cat)

  const wordRows = (cat) => byCat(cat).map(w => [w.label, w.en, w.builtFrom ?? ''])

  return (
    <div>
      <Sh3>Pronouns</Sh3>
      <DataTable headers={['Meaning','Word']} rows={byCat('pronoun').map(w => [w.en, w.label])} />
      <Sh3>Core Vocabulary</Sh3>
      <DataTable headers={['Meaning','Word']} rows={byCat('core').map(w => [w.en, w.label])} />
      <Sh3>People & Relationships</Sh3>
      <Note>The roots mä- (maternal) and tä- (paternal) extend into the grandparent system.</Note>
      <DataTable headers={['Meaning','Word']} rows={byCat('people').map(w => [w.en, w.label])} />
      <Sh3>Numbers</Sh3>
      <RuleBox title="Number System">
        <p style={{ color: "#b8b4ae" }}>Base 10. Unique words for 0-10, then root-based composition above that.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <strong>Teens</strong> — ten + unit: <T>mona me</T> (11), <T>mona tovi</T> (12)<br />
          <strong>Tens</strong> — unit + ten: <T>tovi mona</T> (20), <T>lära mona</T> (30)<br />
          <strong>Combined</strong>: <T>tovi mona veka</T> (24)<br />
          <strong>Hundreds</strong>: <T>soro tovi mona veka</T> (124)<br />
          <strong>Thousands</strong>: <T>tuna soro tovi mona veka</T> (1124)
        </p>
      </RuleBox>
      <DataTable headers={['Number','Word']} rows={byCat('number').map(w => [w.en, w.label])} />
      <Sh3>Emotions</Sh3>
      <RuleBox title="Emotions as Nouns and Verbs">
        <p style={{ color: "#b8b4ae" }}>Emotion nouns end in <T>-u</T>. To use them as verbs, replace <T>-u</T> with the standard conjugation vowel. The infinitive ends in <T>-o</T>.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>lävu</T> — love (noun)<br />
          <T>lävo</T> — to love (infinitive)<br />
          <T>läva</T> — I love &nbsp;<T>läve</T> — you love &nbsp;<T>lävi</T> — he/she loves
        </p>
      </RuleBox>
      <RuleBox title="Light & Dark as Emotional Metaphors">
        <p style={{ color: "#b8b4ae" }}>Joy and sorrow are derived from the adjectives for bright and dark, reflecting a culture where light and darkness carry deep emotional significance.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>säli</T> (bright) \u2192 <T>sälinu</T> (joy)<br />
          <T>moru</T> (dark) \u2192 <T>morunu</T> (sorrow)
        </p>
      </RuleBox>
      <DataTable headers={['Meaning','Word']} rows={byCat('emotion').map(w => [w.en, w.label])} />
      <Sh3>Nature</Sh3>
      <RuleBox title="Productive Morphemes">
        <p style={{ color: "#b8b4ae" }}>Kälori uses a prefix-suffix system for natural phenomena. Prefixes derive directly from core vocabulary.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>va-</T> — water-related, from <T>valo</T> (water)<br />
          <T>kä-</T> — cold / frozen, from <T>käro</T> (cold)<br />
          <T>-vo</T> — falling from the sky<br />
          <T>wo-</T> — air-related, from <T>wona</T> (air)
        </p>
      </RuleBox>
      <DataTable headers={['Meaning','Word','Built from']} rows={byCat('nature').map(w => [w.en, w.label, w.builtFrom ?? '—'])} />
      <Sh3>Adjectives</Sh3>
      <RuleBox title="Position & Emphasis">
        <p style={{ color: "#b8b4ae" }}>Adjectives are invariable — they never change form. Position determines emphasis.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem" }}><strong>Before noun</strong> — neutral, descriptive: <T>väro voli</T> — a warm home</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.4rem" }}><strong>After noun</strong> — emphatic, contrastive: <T>voli väro</T> — the home, warm (warmth is the point)</p>
      </RuleBox>
      <DataTable headers={['Meaning','Word']} rows={byCat('adjective').map(w => [w.en, w.label])} />
      <Sh3>Verbs</Sh3>
      <RuleBox title="Conjugation reminder">
        <p style={{ color: "#b8b4ae" }}>All verbs follow the same pattern. Base form ends in <T>-o</T>. Replace the final vowel for conjugation.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>-a</T> I &nbsp;<T>-e</T> you &nbsp;<T>-i</T> he/she/it &nbsp;<T>-la</T> we &nbsp;<T>-le</T> you (many) &nbsp;<T>-li</T> they
        </p>
      </RuleBox>
      <RuleBox title="Verbs with -ji and -ru">
        <p style={{ color: "#b8b4ae" }}>Every verb immediately extends with the emerging and fading suffixes.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>muloji</T> — falling asleep<br />
          <T>muloru</T> — waking up (sleep fading)<br />
          <T>piloru</T> — life is fading, dying naturally<br />
          <T>käloru</T> — voice going quiet, falling silent<br />
          <T>chivoru</T> — leaving is ending, returning
        </p>
      </RuleBox>
      <DataTable headers={['Meaning','Word']} rows={byCat('verb').map(w => [w.en, w.label])} />
      <Sh3>Time Words</Sh3>
      <RuleBox title="Time Roots">
        <p style={{ color: "#b8b4ae" }}>Time words are built from a small set of roots that mirror the tense particle system exactly.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>ka</T> — full 24-hour cycle (like Swedish dygn)<br />
          <T>sälika</T> — the sunlit day (like Swedish dag)<br />
          <T>wo</T> — now / present<br />
          <T>so</T> — future (same as future tense particle)<br />
          <T>va</T> — past (same as past tense particle)<br />
          <T>vi</T> — early &nbsp;&nbsp;<T>wu</T> — late<br />
          <T>moru</T> — dark, night
        </p>
      </RuleBox>
      <RuleBox title="Compounding">
        <p style={{ color: "#b8b4ae" }}>Days further in the past or future are formed by repeating the root.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>vaka</T> — yesterday &nbsp;&nbsp;<T>vavaka</T> — the day before yesterday<br />
          <T>soka</T> — tomorrow &nbsp;&nbsp;<T>sosoka</T> — the day after tomorrow
        </p>
      </RuleBox>
      <DataTable headers={['Meaning','Word','Built from']} rows={byCat('time').map(w => [w.en, w.label, w.builtFrom ?? '—'])} />
      <Sh3>Questions</Sh3>
      <RuleBox title="Yes/No Questions">
        <p style={{ color: "#b8b4ae" }}>Yes/no questions are formed by placing the particle <T>ke</T> at the start of the sentence. Word order stays the same.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>Mäna</T> — I eat<br />
          <T>Ke mäna?</T> — Do I eat? / Am I eating?
        </p>
      </RuleBox>
      <RuleBox title="Question Words">
        <p style={{ color: "#b8b4ae" }}>All question words share the <T>ke-</T> root, forming a consistent interrogative family. The question word replaces the part of the sentence being asked about.</p>
      </RuleBox>
      <DataTable headers={['Meaning','Word']} rows={byCat('question').map(w => [w.en, w.label])} />
      <Sh3>Prepositions</Sh3>
      <RuleBox title="Usage">
        <p style={{ color: "#b8b4ae" }}>Prepositions sit directly before the noun they relate to, just like English.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem" }}><T>Venla sona avoli</T> — we come to the home<br /><T>Mäna mäto ameno</T> — I eat with the person</p>
      </RuleBox>
      <DataTable headers={['Meaning','Word']} rows={byCat('prep').map(w => [w.en, w.label])} />
      <Sh3>Conjunctions</Sh3>
      <RuleBox title="Usage">
        <p style={{ color: "#b8b4ae" }}>Conjunctions sit between the clauses they connect, just like English.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>Teva aluva sevo eteva asova</T> — I see the moon but not the sun<br />
          <T>So venla ni käro</T> — We will come if it is cold<br />
          <T>Tesa käro emänla</T> — Because of the cold we don\'t eat<br />
          <T>Mäna sa chelä</T> — I think that it is good
        </p>
      </RuleBox>
      <DataTable headers={['Meaning','Word']} rows={byCat('conj').map(w => [w.en, w.label])} />
      <Sh3>Seasons</Sh3>
      <RuleBox title="Season Roots">
        <p style={{ color: "#b8b4ae" }}>Seasons are built from the warm/cold roots combined with <T>-ji</T> and <T>-ru</T> and the year word <T>noka</T>.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>vä-</T> — warm &nbsp;&nbsp;<T>kä-</T> — cold<br />
          <T>-ji</T> — emerging &nbsp;&nbsp;<T>-ru</T> — fading<br />
          <T>noka</T> — year / season
        </p>
      </RuleBox>
      <RuleBox title="Spring and Autumn synonyms">
        <p style={{ color: "#b8b4ae" }}>Spring and autumn each have two names depending on perspective — what is arriving or what is leaving.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <strong>Spring</strong> &nbsp;<T>väjinoka</T> (warmth emerging) or <T>kärunoka</T> (cold fading)<br />
          <strong>Autumn</strong> &nbsp;<T>käjinoka</T> (cold emerging) or <T>värunoka</T> (warmth fading)
        </p>
      </RuleBox>
      <DataTable headers={['Meaning','Word','Built from']} rows={byCat('seasons').map(w => [w.en, w.label, w.builtFrom ?? '—'])} />
    </div>
  )
}

function Sentences({ data }) {
  return (
    <div>
      <Note>This section will grow as the language develops.</Note>
      {data.sentences.map((s, i) => (
        <div key={i} style={{
          padding: '1rem 1.5rem', background: 'var(--bg-inset)',
          border: '1px solid var(--border-2)', borderRadius: 4, marginBottom: '0.8rem',
        }}>
          <T><span style={{ fontSize: '1.3rem', display: 'block', marginBottom: '0.2rem' }}>{s.kalori}</span></T>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-dim)', fontStyle: 'italic' }}>{s.en}</span>
        </div>
      ))}
    </div>
  )
}

function Writing({ data }) {
  return (
    <div>
      <Note placeholder>No writing system has been designed yet. This section is reserved for future development.</Note>
      <p style={{ color: "#b8b4ae", lineHeight: 1.7, marginBottom: "0.8rem" }}>Possible directions:</p>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {[
          ["Alphabet", "one symbol per phoneme, adapted from or inspired by Latin/Nordic runes"],
          ["Syllabary", "one symbol per CV syllable, fitting given the strict CV phonotactics"],
          ["Featural", "symbols encode phonetic features, like Korean Hangul"],
        ].map(([t, d]) => (
          <li key={t} style={{ padding: "0.4rem 0 0.4rem 1.2rem", color: "#b8b4ae", fontSize: "1.05rem", position: "relative" }}>
            <span style={{ position: "absolute", left: 0, color: "#4a5568" }}>—</span><strong>{t}</strong> — {d}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Culture({ data }) {
  return (
    <div>
      <Note placeholder>This section is reserved for cultural worldbuilding as the language develops.</Note>
      <Sh3>Observations so far</Sh3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {[
          "Greetings and agreement (cho, chä) are short and open — approachable and immediate",
          "The root nä- appears in give (nävo) — a possible cultural link between warmth and generosity",
          "The moon (luva) has a soft, intimate sound — may reflect cultural significance",
        "The past tense particle va and future particle so are the same roots as yesterday (vaka) and tomorrow (soka) — time and grammar are unified in Kälori",
        "The distinction between ka (full 24h cycle) and sälika (sunlit hours) reflects a Nordic cultural awareness of light and darkness",
          "The va- and kä- morpheme system reflects a culture attuned to weather and water",
        ].map(t => (
          <li key={t} style={{ padding: "0.4rem 0 0.4rem 1.2rem", color: "#b8b4ae", fontSize: "1.05rem", position: "relative" }}>
            <span style={{ position: "absolute", left: 0, color: "#4a5568" }}>—</span>{t}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ── Main Reference component ──────────────────────────────────────────────────
const SECTIONS = [
  { id: 'overview',   title: 'Overview',          icon: '◈' },
  { id: 'phonology',  title: 'Phonology',         icon: '◎' },
  { id: 'grammar',    title: 'Grammar',           icon: '◉' },
  { id: 'lexicon',    title: 'Lexicon',           icon: '◇' },
  { id: 'sentences',  title: 'Example Sentences', icon: '◌' },
  { id: 'writing',    title: 'Writing System',    icon: '◫' },
  { id: 'culture',    title: 'Culture & Notes',    icon: '◍' },
]

export default function Reference({ data, words, notes }) {
  const [active, setActive] = useState('overview')

  const renderSection = () => {
    switch (active) {
      case 'overview':  return <Overview data={data} />
      case 'phonology': return <Phonology data={data} />
      case 'grammar':   return <Grammar />
      case 'lexicon':   return <Lexicon words={words} notes={notes} />
      case 'sentences': return <Sentences data={data} />
      case 'writing':   return <Writing data={data} />
      case 'culture':   return <Culture data={data} />
      default: return null
    }
  }

  const current = SECTIONS.find(s => s.id === active)

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Sidebar */}
      <nav style={{
        width: 190, flexShrink: 0, padding: '2rem 1rem',
        borderRight: '1px solid var(--border)', background: 'var(--bg-card)',
        display: 'flex', flexDirection: 'column', gap: '0.2rem',
        overflowY: 'auto',
      }}>
        {SECTIONS.map(s => (
          <button key={s.id} onClick={() => setActive(s.id)} style={{
            background: active === s.id ? 'var(--bg-inset)' : 'none',
            border: 'none',
            color: active === s.id ? 'var(--gold)' : 'var(--text-dim)',
            fontFamily: "'Crimson Pro', serif",
            fontSize: '0.95rem',
            padding: '0.5rem 0.8rem',
            textAlign: 'left',
            borderRadius: 4,
            display: 'flex', alignItems: 'center', gap: '0.6rem',
            fontWeight: active === s.id ? 600 : 400,
            transition: 'color 0.15s, background 0.15s',
          }}>
            <span style={{ fontSize: '0.7rem', opacity: 0.6 }}>{s.icon}</span>
            {s.title}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main style={{ flex: 1, padding: '2.5rem 3rem', overflowY: 'auto' }}>
        <div style={{
          display: 'flex', alignItems: 'baseline', gap: '1rem',
          marginBottom: '2.5rem', paddingBottom: '1rem',
          borderBottom: '1px solid var(--border)',
        }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-faint)' }}>{current.icon}</span>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.6rem', fontWeight: 400, color: 'var(--gold)', letterSpacing: '0.06em' }}>
            {current.title}
          </h2>
        </div>
        {renderSection()}
      </main>
    </div>
  )
}
