import { useState } from "react";

const VOWELS = [
  ["a", "/a/", "father"],
  ["\u00e4", "/\u00e6/", "Swedish/German \u00e4 \u2014 like air without the r"],
  ["e", "/\u025b/", "bed"],
  ["i", "/i/", "see"],
  ["o", "/o\u02d0/", "Swedish o \u2014 deep and rounded"],
  ["u", "/\u0289/", "Swedish u \u2014 like tube, lips forward"],
];

const CONSONANTS = [
  ["ch", "/\u0283/", "sh in shore, shine"],
  ["f", "/f/", "f in flow, soft"],
  ["h", "/h/", "home"],
  ["j", "/j/", "yes"],
  ["k", "/k/", "kind"],
  ["l", "/l/", "light"],
  ["m", "/m/", "moon"],
  ["n", "/n/", "night"],
  ["p", "/p/", "peace"],
  ["r", "/r/", "soft rolled r, like Spanish pero"],
  ["s", "/s/", "sea"],
  ["t", "/t/", "tree"],
  ["v", "/v/", "voice"],
  ["w", "/w/", "warm"],
];

const PRONOUNS = [
  ["I / me", "ma"],
  ["You", "vi"],
  ["He / She / It", "no"],
  ["We", "mala"],
  ["You (many)", "vele"],
  ["They", "noli"],
];

const CORE_VOCAB = [
  ["hello (to one)", "cho"],
  ["hello (to a group)", "choli"],
  ["goodbye (to one)", "chovo"],
  ["goodbye (to a group)", "cholivo"],
  ["yes, agreement", "ch\u00e4"],
  ["no, negation", "ech\u00e4"],
  ["water", "valo"],
  ["fire", "v\u00e4ni"],
  ["home / house", "voli"],
  ["person / human", "meno"],
  ["child", "tilo"],
  ["sun", "sova"],
  ["moon", "luva"],

];

const PEOPLE = [
  ["mother", "m\u00e4va"],
  ["father", "t\u00e4vo"],
  ["sister", "chela"],
  ["brother", "vero"],
  ["family", "w\u00e4t\u00e4"],
  ["friend", "melo"],
  ["elder", "novu"],
  ["stranger", "tirave"],
  ["name", "n\u00e4mo"],
  ["grandmother (maternal)", "m\u00e4nova"],
  ["grandfather (maternal)", "m\u00e4novo"],
  ["grandmother (paternal)", "t\u00e4nova"],
  ["grandfather (paternal)", "t\u00e4novo"],
];

const NUMBERS = [
  ["0", "noni"],
  ["1", "me"],
  ["2", "tovi"],
  ["3", "l\u00e4ra"],
  ["4", "veka"],
  ["5", "s\u00e4no"],
  ["6", "welo"],
  ["7", "chevo"],
  ["8", "rivo"],
  ["9", "n\u00e4la"],
  ["10", "mona"],
  ["100", "soro"],
  ["1000", "tuna"],
];

const NATURE = [
  ["tree", "levo", "\u2014"],
  ["forest", "levoli", "levo + plural"],
  ["river", "var\u00e4na", "va- + r\u00e4na"],
  ["lake", "vanala", "va- + nala"],
  ["rain", "vaso", "va- + -vo (water falling)"],
  ["ice", "k\u00e4va", "k\u00e4- + va (frozen water)"],
  ["snow", "k\u00e4valu", "k\u00e4- + va + lu"],
  ["snow (falling)", "k\u00e4valuvo", "k\u00e4valu + -vo"],
  ["hail", "k\u00e4vano", "k\u00e4- + va + no"],
  ["hail (falling)", "k\u00e4vanovo", "k\u00e4vano + -vo"],
  ["stone / rock", "kolo", "\u2014"],
  ["flower", "f\u00e4ra", "\u2014"],
  ["grass", "v\u00e4la", "\u2014"],
  ["mountain", "koru", "\u2014"],
  ["wind", "wor\u00e4na", "wo- + r\u00e4na (moving air)"],
  ["sky", "soveli", "\u2014"],
  ["air", "wona", "\u2014"],
  ["earth / ground", "m\u00f6ra", "\u2014"],
];


const EMOTIONS = [
  ["love", "l\u00e4vu", "\u2014"],
  ["joy", "s\u00e4linu", "from s\u00e4li (bright)"],
  ["sorrow", "morunu", "from moru (dark)"],
  ["fear", "l\u00e4nu", "\u2014"],
  ["anger", "revu", "\u2014"],
  ["hope", "solu", "\u2014"],
  ["longing", "ves\u00e4linu", "\u2014"],
  ["shame", "kivu", "\u2014"],
  ["pride", "rolovu", "\u2014"],
  ["peace / calm", "lunu", "\u2014"],
  ["gratitude", "jevu", "\u2014"],
];


const QUESTIONS = [
  ["? (yes/no marker)", "ke"],
  ["who", "kema"],
  ["what", "keno"],
  ["where", "kevo"],
  ["when", "keti"],
  ["why", "kesa"],
  ["how", "kevi"],
];


const CONJUNCTIONS = [
  ["and", "co"],
  ["but", "sevo"],
  ["or", "ova"],
  ["because", "tesa"],
  ["so / therefore", "sovi"],
  ["if", "ni"],
  ["when", "keti"],
  ["that", "sa"],
];


const TIME_WORDS = [
  ["day", "ka", "—"],
  ["now", "wo", "—"],
  ["today", "woka", "wo + ka"],
  ["tomorrow", "soka", "so + ka"],
  ["day after tomorrow", "sosoka", "so + so + ka"],
  ["yesterday", "vaka", "va + ka"],
  ["day before yesterday", "vavaka", "va + va + ka"],
  ["early", "vi", "—"],
  ["late", "wu", "—"],
  ["morning", "vika / kaji", "vi + ka / ka + ji (day beginning)"],
  ["evening", "wuka / karu", "wu + ka / ka + ru (day fading)"],
  ["night", "moruka", "moru + ka (dark-time)"],
  ["always", "kelo", "—"],
  ["sometimes", "ukelo", "—"],
  ["never", "ekelo", "e- + kelo"],
];


const VERBS = [
  ["to eat", "mäno"],
  ["to see", "tevo"],
  ["to come", "veno"],
  ["to give", "nävo"],
  ["to speak", "kälo"],
  ["to hear", "vulo"],
  ["to know", "sino"],
  ["to want", "velo"],
  ["to need", "mero"],
  ["to live", "pilo"],
  ["to sleep", "mulo"],
  ["to walk", "paso"],
  ["to make", "tano"],
  ["to think", "kino"],
  ["to feel", "lävo"],
  ["to ask", "wero"],
  ["to stay", "relo"],
  ["to leave", "chivo"],
  ["to open", "välo"],
  ["to close", "kävo"],
  ["to go", "faro"],
];


const SEASONS = [
  ["year", "noka", "—"],
  ["winter", "känoka", "kä + noka (cold-year)"],
  ["summer", "vänoka", "vä + noka (warm-year)"],
  ["spring", "väjinoka", "vä + ji + noka (warmth emerging)"],
  ["spring (synonym)", "kärunoka", "kä + ru + noka (cold fading)"],
  ["autumn", "käjinoka", "kä + ji + noka (cold emerging)"],
  ["autumn (synonym)", "värunoka", "vä + ru + noka (warmth fading)"],
];

const ADJECTIVES = [
  ["warm", "v\u00e4ro"],
  ["cold", "k\u00e4ro"],
  ["bright", "s\u00e4li"],
  ["dark", "moru"],
  ["small", "tile"],
  ["large", "lova"],
  ["good", "chel\u00e4"],
  ["bad", "kuro"],
];

const PREPOSITIONS = [
  ["to / towards", "sona"],
  ["from", "nevo"],
  ["at / in / on", "leva"],
  ["with", "m\u00e4to"],
  ["without", "em\u00e4to"],
  ["for", "telo"],
  ["of", "ko"],
];

const SENTENCES = [
  ["Teva aluva", "I see the moon"],
  ["Ma teva no", "I see him/her (formal)"],
  ["No va venoi", "He/she came"],
  ["Mala so m\u00e4nla", "We will eat"],
  ["Cho, vi venoe", "Hello, you came"],
  ["Venla sona avoli", "We come to the home"],
];

function T({ children }) {
  return <span style={{ fontStyle: "italic", color: "#c9b99a", fontSize: "1.05em" }}>{children}</span>;
}

function RuleBox({ title, children }) {
  return (
    <div style={{ background: "#131820", border: "1px solid #2a2f3a", borderLeft: "3px solid #4a6080", borderRadius: 4, padding: "1.2rem 1.5rem", margin: "1.5rem 0" }}>
      {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
      {children}
    </div>
  );
}

function Note({ children, placeholder }) {
  const style = {
    fontStyle: "italic", color: "#6a7a8a", fontSize: "0.95rem",
    ...(placeholder ? { background: "#131820", border: "1px dashed #2a2f3a", borderRadius: 4, padding: "1rem 1.5rem", display: "block", marginBottom: "1.5rem" } : {})
  };
  return <p style={style}>{children}</p>;
}

function DataTable({ headers, rows }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "1.5rem", fontSize: "1rem" }}>
      <thead>
        <tr>{headers.map(h => <th key={h} style={{ fontFamily: "'Cinzel', serif", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#4a5568", padding: "0.5rem 0.8rem", borderBottom: "1px solid #2a2f3a", textAlign: "left", fontWeight: 400 }}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ borderBottom: "1px solid #1e2330" }}>
            {row.map((cell, j) => (
              <td key={j} style={{ padding: "0.55rem 0.8rem", color: j === 1 || (headers.length === 2 && j === 1) ? "#c9b99a" : "#c4c0ba", fontStyle: j === 1 ? "italic" : "normal", fontSize: j === 2 ? "0.9rem" : "1rem", color: j === 2 ? "#6a7a8a" : j === 1 ? "#c9b99a" : "#c4c0ba" }}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function SectionH3({ children }) {
  return <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.12em", color: "#8a9ab5", textTransform: "uppercase", margin: "2rem 0 0.8rem" }}>{children}</h3>;
}

function Overview() {
  const meta = [
    ["Name", "K\u00e4lori"], ["Sound", "Soft & flowing"], ["Inspiration", "Nordic / Northern European"],
    ["Culture", "Warm & communal"], ["Word Order", "SVO"], ["Complexity", "Simple & regular"],
  ];
  return (
    <div>
      <p style={{ fontSize: "1.15rem", color: "#8a9ab5", fontStyle: "italic", marginBottom: "2rem" }}>A soft, flowing constructed language inspired by Nordic warmth and community.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.8rem", marginBottom: "2rem" }}>
        {meta.map(([l, v]) => (
          <div key={l} style={{ background: "#131820", border: "1px solid #2a2f3a", borderRadius: 4, padding: "0.8rem 1rem" }}>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#4a5568" }}>{l}</div>
            <div style={{ fontSize: "1rem", color: "#c4c0ba" }}>{v}</div>
          </div>
        ))}
      </div>
      <SectionH3>First Words</SectionH3>
      {[["cho", "hello (one)"], ["choli", "hello (group)"], ["chovo", "goodbye (one)"], ["cholivo", "goodbye (group)"], ["ch\u00e4", "yes"], ["ech\u00e4", "no"]].map(([w, m]) => (
        <div key={w} style={{ display: "flex", alignItems: "baseline", gap: "1.5rem", padding: "0.6rem 0", borderBottom: "1px solid #1e2330" }}>
          <T>{w}</T><span style={{ color: "#7a7a8a", fontSize: "1rem" }}>{m}</span>
        </div>
      ))}
    </div>
  );
}

function Phonology() {
  return (
    <div>
      <SectionH3>Vowels</SectionH3>
      <DataTable headers={["Symbol", "Sound", "Like..."]} rows={VOWELS} />
      <SectionH3>Consonants</SectionH3>
      <DataTable headers={["Symbol", "Sound", "Like..."]} rows={CONSONANTS} />
      <RuleBox title="Phonotactics">
        <p style={{ color: "#b8b4ae", lineHeight: 1.7 }}>All syllables follow <strong>CV</strong> (consonant + vowel) or <strong>V</strong> (vowel alone) structure. Every syllable ends in a vowel. No consonant clusters.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem" }}>
          {"\u2713 "}<T>k\u00e4\u00b7lo\u00b7ri</T>{" \u00a0\u2713 "}<T>me\u00b7no</T>{" \u00a0\u2717 stravn \u00a0\u2717 krolt"}
        </p>
      </RuleBox>
    </div>
  );
}

function Grammar() {
  const conjRows = [
    ["I", "-a", "m\u00e4na"],
    ["You", "-e", "m\u00e4ne"],
    ["He / She / It", "-i", "m\u00e4ni"],
    ["We", "-la", "m\u00e4nla"],
    ["You (many)", "-le", "m\u00e4nle"],
    ["They", "-li", "m\u00e4nli"],
  ];
  const tenseRows = [
    ["Present", "(none)", "m\u00e4na", "I eat"],
    ["Past", "va", "va m\u00e4na", "I ate"],
    ["Future", "so", "so m\u00e4na", "I will eat"],
  ];
  const nounRows = [
    ["Root (indefinite)", "tilo", "child / a child"],
    ["Definite", "atilo", "the child"],
    ["Plural", "tiloli", "children"],
    ["Definite plural", "atiloli", "the children"],
  ];
  const negRows = [
    ["m\u00e4na", "em\u00e4na", "I don't eat"],
    ["teva", "eteva", "I don't see"],
    ["venla", "evenla", "we don't come"],
    ["va m\u00e4na", "va em\u00e4na", "I didn't eat"],
    ["so teva", "so eteva", "I won't see"],
  ];
  return (
    <div>
      <RuleBox title="Word Order">
        <p style={{ color: "#b8b4ae" }}><strong>SVO</strong> — Subject · Verb · Object</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem" }}><T>Ma teva no</T> — I see him/her</p>
      </RuleBox>
      <SectionH3>Nouns</SectionH3>
      <ul style={{ listStyle: "none", padding: 0, margin: "0.5rem 0 1rem" }}>
        {["No grammatical gender — all nouns treated the same", "No case marking — word order signals grammatical role", "Definite form by adding prefix a- to the noun", "Plural formed by adding suffix -li to the noun", "Definite plural combines both: a- + root + -li"].map(t => (
          <li key={t} style={{ padding: "0.4rem 0 0.4rem 1.2rem", color: "#b8b4ae", fontSize: "1.05rem", position: "relative" }}>
            <span style={{ position: "absolute", left: 0, color: "#4a5568" }}>—</span>{t}
          </li>
        ))}
      </ul>
      <DataTable headers={["Form", "Example", "Meaning"]} rows={nounRows} />
      <SectionH3>Tense</SectionH3>
      <p style={{ color: "#b8b4ae", lineHeight: 1.7, marginBottom: "0.8rem" }}>Verbs do not change for tense. Tense is marked by a particle placed before the verb.</p>
      <DataTable headers={["Tense", "Particle", "Example", "Meaning"]} rows={tenseRows} />
      <SectionH3>Verb Conjugation</SectionH3>
      <p style={{ color: "#b8b4ae", lineHeight: 1.7, marginBottom: "0.8rem" }}>Verbs conjugate by changing their final vowel. The base (infinitive) form ends in <T>-o</T>.</p>
      <DataTable headers={["Person", "Ending", "Example (m\u00e4no)"]} rows={conjRows} />
      <RuleBox title="Subject Dropping">
        <p style={{ color: "#b8b4ae" }}>Both forms are equally correct. Including the subject is more <strong>formal or emphatic</strong>; omitting it is casual and intimate.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem" }}><T>m\u00e4na</T> — I eat (casual)<br /><T>ma m\u00e4na</T> — I eat (formal / emphatic)</p>
      </RuleBox>
      <SectionH3>Negation</SectionH3>
      <p style={{ color: "#b8b4ae", lineHeight: 1.7, marginBottom: "0.8rem" }}>Negation is formed by adding the prefix <T>e-</T> to the verb. Tense particles sit before the verb as usual.</p>
      <DataTable headers={["Positive", "Negative", "Meaning"]} rows={negRows} />
      <RuleBox title="e- as a General Negation Prefix">
        <p style={{ color: "#b8b4ae" }}>The prefix <T>e-</T> is not limited to verbs — it can negate other words too, most naturally prepositions.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem" }}><T>m\u00e4to</T> (with) → <T>em\u00e4to</T> (without)</p>
        <Note>If a verb root begins with a vowel, insert a soft -r- buffer: er- + root.</Note>
      </RuleBox>

      <SectionH3>The Fading Suffix -ru</SectionH3>
      <p style={{ color: "#b8b4ae", lineHeight: 1.7, marginBottom: "0.8rem" }}>The suffix <T>-ru</T> attaches after the conjugation vowel to express the fading, ending, or dying out of something. It works on verbs, emotions, and noun-turned-verbs alike. The infinitive uses <T>-oru</T>.</p>
      <RuleBox title="Structure">
        <p style={{ color: "#b8b4ae" }}>stem + conjugation vowel + <T>ru</T></p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>l\u00e4voru</T> — to fall out of love (infinitive)<br />
          <T>l\u00e4varu</T> — I am falling out of love<br />
          <T>l\u00e4veru</T> — you are falling out of love<br />
          <T>l\u00e4viru</T> — he/she is falling out of love<br />
          <T>l\u00e4vlaru</T> — we are falling out of love
        </p>
      </RuleBox>
      <SectionH3>Examples</SectionH3>
      {[
        ["v\u00e4niru", "the fire is going out"],
        ["morunaru", "I am losing the sorrow"],
        ["s\u00e4liru", "the brightness is fading"],
        ["valoru", "the water is running out"],
        ["v\u00e4loru", "the warmth is fading"],
        ["sovaru", "the sun is setting"],
        ["levoru", "a tree is dying"],
        ["k\u00e4varu", "the ice is melting"],
        ["wor\u00e4naru", "the wind is dying down"],
        ["noru", "it is dying"],
      ].map(([k, e]) => (
        <div key={k} style={{ padding: "0.8rem 1.5rem", background: "#131820", border: "1px solid #2a2f3a", borderRadius: 4, marginBottom: "0.6rem" }}>
          <T><span style={{ fontSize: "1.1rem", display: "block", marginBottom: "0.2rem" }}>{k}</span></T>
          <span style={{ fontSize: "0.9rem", color: "#6a7a8a", fontStyle: "italic" }}>{e}</span>
        </div>
      ))}

      <SectionH3>The Emerging Suffix -ji</SectionH3>
      <p style={{ color: "#b8b4ae", lineHeight: 1.7, marginBottom: "0.8rem" }}>The suffix <T>-ji</T> attaches after the conjugation vowel to express beginning, emerging, or growing. It is the counterpart to <T>-ru</T>. The infinitive uses <T>-oji</T>.</p>
      <RuleBox title="Structure">
        <p style={{ color: "#b8b4ae" }}>stem + conjugation vowel + <T>ji</T></p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>l\u00e4voji</T> — to fall in love (infinitive)<br />
          <T>l\u00e4vaji</T> — I am falling in love<br />
          <T>l\u00e4veji</T> — you are falling in love<br />
          <T>l\u00e4viji</T> — he/she is falling in love<br />
          <T>l\u00e4vlaji</T> — we are falling in love
        </p>
      </RuleBox>
      <RuleBox title="-ji and -ru as a pair">
        <p style={{ color: "#b8b4ae" }}>Together the two suffixes express the full cycle of any state or phenomenon.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>sovaji</T> — the sun is rising &nbsp;&nbsp;<T>sovaru</T> — the sun is setting<br />
          <T>v\u00e4niji</T> — the fire is kindling &nbsp;&nbsp;<T>v\u00e4niru</T> — the fire is going out<br />
          <T>k\u00e4vaji</T> — ice is forming &nbsp;&nbsp;<T>k\u00e4varu</T> — ice is melting<br />
          <T>l\u00e4vaji</T> — I am falling in love &nbsp;&nbsp;<T>l\u00e4varu</T> — I am falling out of love<br />
          <T>morunuji</T> — sorrow is rising &nbsp;&nbsp;<T>morunaru</T> — sorrow is fading<br />
          <T>levoji</T> — a tree is sprouting &nbsp;&nbsp;<T>levoru</T> — a tree is dying<br />
          <T>wor\u00e4naji</T> — the wind is picking up &nbsp;&nbsp;<T>wor\u00e4naru</T> — the wind is dying down
        </p>
      </RuleBox>

    </div>
  );
}

function Prepositions() {
  return (
    <div>
      <RuleBox title="Usage">
        <p style={{ color: "#b8b4ae" }}>Prepositions sit directly before the noun they relate to, just like English.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem" }}><T>Venla sona avoli</T> — we come to the home<br /><T>M\u00e4na m\u00e4to ameno</T> — I eat with the person</p>
      </RuleBox>
      <DataTable headers={["Meaning", "Word"]} rows={PREPOSITIONS} />
      <Note>The at/in/on distinction is intentionally collapsed into leva for simplicity. These can be split later if needed.</Note>
    </div>
  );
}

function Adjectives() {
  const formRows = [
    ["Indefinite singular", "v\u00e4ro voli", "a warm home"],
    ["Definite singular", "v\u00e4ro avoli", "the warm home"],
    ["Indefinite plural", "v\u00e4ro volili", "warm homes"],
    ["Definite plural", "v\u00e4ro avolili", "the warm homes"],
  ];
  return (
    <div>
      <RuleBox title="Position & Emphasis">
        <p style={{ color: "#b8b4ae" }}>Adjectives are invariable — they never change form. Position determines emphasis.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem" }}><strong>Before noun</strong> — neutral, descriptive: <T>v\u00e4ro voli</T> — a warm home</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.4rem" }}><strong>After noun</strong> — emphatic, contrastive: <T>voli v\u00e4ro</T> — the home, warm (warmth is the point)</p>
      </RuleBox>
      <SectionH3>With Definite & Plural Nouns</SectionH3>
      <DataTable headers={["Form", "Example", "Meaning"]} rows={formRows} />
      <SectionH3>Vocabulary</SectionH3>
      <DataTable headers={["Meaning", "Word"]} rows={ADJECTIVES} />
    </div>
  );
}


function Questions() {
  return (
    <div>
      <RuleBox title="Yes/No Questions">
        <p style={{ color: "#b8b4ae" }}>Yes/no questions are formed by placing the particle <T>ke</T> at the start of the sentence. Word order stays the same.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>M\u00e4na</T> \u2014 I eat<br />
          <T>Ke m\u00e4na?</T> \u2014 Do I eat? / Am I eating?
        </p>
      </RuleBox>
      <RuleBox title="Question Words">
        <p style={{ color: "#b8b4ae" }}>All question words share the <T>ke-</T> root, forming a consistent interrogative family. The question word replaces the part of the sentence being asked about.</p>
      </RuleBox>
      <DataTable headers={["Meaning", "Word"]} rows={QUESTIONS} />
      <SectionH3>Examples</SectionH3>
      {[
        ["Ke venla sona avoli?", "Are we going home?"],
        ["Kema va venoi?", "Who came?"],
        ["Keno teva vi?", "What do you see?"],
        ["Kevo leva avoli?", "Where is the home?"],
        ["Keti venoi?", "When did he/she come?"],
        ["Kesa em\u00e4na vi?", "Why don\'t you eat?"],
        ["Kevi venla sona avoli?", "How do we get home?"],
      ].map(([k, e]) => (
        <div key={k} style={{ padding: "1rem 1.5rem", background: "#131820", border: "1px solid #2a2f3a", borderRadius: 4, marginBottom: "0.8rem" }}>
          <T><span style={{ fontSize: "1.3rem", display: "block", marginBottom: "0.2rem" }}>{k}</span></T>
          <span style={{ fontSize: "0.9rem", color: "#6a7a8a", fontStyle: "italic" }}>{e}</span>
        </div>
      ))}
    </div>
  );
}


function Conjunctions() {
  return (
    <div>
      <RuleBox title="Usage">
        <p style={{ color: "#b8b4ae" }}>Conjunctions sit between the clauses they connect, just like English.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>Teva aluva sevo eteva asova</T> — I see the moon but not the sun<br />
          <T>So venla ni k\u00e4ro</T> — We will come if it is cold<br />
          <T>Tesa k\u00e4ro em\u00e4nla</T> — Because of the cold we don\'t eat<br />
          <T>M\u00e4na sa chel\u00e4</T> — I think that it is good
        </p>
      </RuleBox>
      <DataTable headers={["Meaning", "Word"]} rows={CONJUNCTIONS} />
      <Note>The question word keti (when) doubles as a conjunction, just as in English.</Note>
    </div>
  );
}


function TimeWords() {
  return (
    <div>
      <RuleBox title="Time Roots">
        <p style={{ color: "#b8b4ae" }}>Time words are built from a small set of roots that mirror the tense particle system exactly.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>ka</T> — full 24-hour cycle (like Swedish dygn)<br />
          <T>s\u00e4lika</T> — the sunlit day (like Swedish dag)<br />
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
      <DataTable headers={["Meaning", "Word", "Built from"]} rows={TIME_WORDS} />
    </div>
  );
}


function Verbs() {
  return (
    <div>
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
      <DataTable headers={["Meaning", "Word"]} rows={VERBS} />
    </div>
  );
}


function Seasons() {
  return (
    <div>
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
      <DataTable headers={["Meaning", "Word", "Built from"]} rows={SEASONS} />
    </div>
  );
}

function Lexicon() {
  return (
    <div>
      <SectionH3>Pronouns</SectionH3>
      <DataTable headers={["Meaning", "Word"]} rows={PRONOUNS} />
      <SectionH3>Core Vocabulary</SectionH3>
      <DataTable headers={["Meaning", "Word"]} rows={CORE_VOCAB} />
      <SectionH3>People & Relationships</SectionH3>
      <Note>The roots m\u00e4- (maternal) and t\u00e4- (paternal) extend productively into the grandparent system and possibly further.</Note>
      <DataTable headers={["Meaning", "Word"]} rows={PEOPLE} />
      <SectionH3>Numbers</SectionH3>
      <RuleBox title="Number System">
        <p style={{ color: "#b8b4ae" }}>Base 10. Unique words for 0\u201310, then root-based composition above that.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <strong>Teens</strong> — ten + unit: <T>mona me</T> (11), <T>mona tovi</T> (12)<br />
          <strong>Tens</strong> — unit + ten: <T>tovi mona</T> (20), <T>l\u00e4ra mona</T> (30)<br />
          <strong>Combined</strong>: <T>tovi mona veka</T> (24)<br />
          <strong>Hundreds</strong>: <T>soro tovi mona veka</T> (124)<br />
          <strong>Thousands</strong>: <T>tuna soro tovi mona veka</T> (1124)
        </p>
      </RuleBox>
      <DataTable headers={["Number", "Word"]} rows={NUMBERS} />

      <SectionH3>Emotions</SectionH3>
      <RuleBox title="Emotions as Nouns and Verbs">
        <p style={{ color: "#b8b4ae" }}>Emotion nouns end in <T>-u</T>. To use them as verbs, replace <T>-u</T> with the standard conjugation vowel. The infinitive ends in <T>-o</T>.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>l\u00e4vu</T> — love (noun)<br />
          <T>l\u00e4vo</T> — to love (infinitive)<br />
          <T>l\u00e4va</T> — I love &nbsp;<T>l\u00e4ve</T> — you love &nbsp;<T>l\u00e4vi</T> — he/she loves
        </p>
      </RuleBox>
      <RuleBox title="Light & Dark as Emotional Metaphors">
        <p style={{ color: "#b8b4ae" }}>Joy and sorrow are derived from the adjectives for bright and dark, reflecting a culture where light and darkness carry deep emotional significance.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>s\u00e4li</T> (bright) \u2192 <T>s\u00e4linu</T> (joy)<br />
          <T>moru</T> (dark) \u2192 <T>morunu</T> (sorrow)
        </p>
      </RuleBox>
      <DataTable headers={["Meaning", "Word", "Note"]} rows={EMOTIONS} />
      <SectionH3>Nature</SectionH3>
      <RuleBox title="Productive Morphemes">
        <p style={{ color: "#b8b4ae" }}>Kälori uses a prefix-suffix system for natural phenomena. Prefixes derive directly from core vocabulary.</p>
        <p style={{ fontSize: "1rem", color: "#8a9ab5", marginTop: "0.5rem", lineHeight: 2 }}>
          <T>va-</T> — water-related, from <T>valo</T> (water)<br />
          <T>k\u00e4-</T> — cold / frozen, from <T>k\u00e4ro</T> (cold)<br />
          <T>-vo</T> — falling from the sky<br />
          <T>wo-</T> — air-related, from <T>wona</T> (air)
        </p>
      </RuleBox>
      <DataTable headers={["Meaning", "Word", "Built from"]} rows={NATURE} />
    </div>
  );
}

function Sentences() {
  return (
    <div>
      <Note>This section will grow as the language develops.</Note>
      {SENTENCES.map(([k, e]) => (
        <div key={k} style={{ padding: "1rem 1.5rem", background: "#131820", border: "1px solid #2a2f3a", borderRadius: 4, marginBottom: "0.8rem" }}>
          <T><span style={{ fontSize: "1.3rem", display: "block", marginBottom: "0.2rem" }}>{k}</span></T>
          <span style={{ fontSize: "0.9rem", color: "#6a7a8a", fontStyle: "italic" }}>{e}</span>
        </div>
      ))}
    </div>
  );
}

function Writing() {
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
  );
}

function Culture() {
  return (
    <div>
      <Note placeholder>This section is reserved for cultural worldbuilding as the language develops.</Note>
      <SectionH3>Observations so far</SectionH3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {[
          "Greetings and agreement (cho, ch\u00e4) are short and open \u2014 approachable and immediate",
          "The root n\u00e4- appears in give (n\u00e4vo) \u2014 a possible cultural link between warmth and generosity",
          "The moon (luva) has a soft, intimate sound \u2014 may reflect cultural significance",
        "The past tense particle va and future particle so are the same roots as yesterday (vaka) and tomorrow (soka) \u2014 time and grammar are unified in K\u00e4lori",
        "The distinction between ka (full 24h cycle) and s\u00e4lika (sunlit hours) reflects a Nordic cultural awareness of light and darkness",
          "The va- and k\u00e4- morpheme system reflects a culture attuned to weather and water",
        ].map(t => (
          <li key={t} style={{ padding: "0.4rem 0 0.4rem 1.2rem", color: "#b8b4ae", fontSize: "1.05rem", position: "relative" }}>
            <span style={{ position: "absolute", left: 0, color: "#4a5568" }}>—</span>{t}
          </li>
        ))}
      </ul>
    </div>
  );
}

const SECTIONS = [
  { id: "overview",     title: "Overview",          icon: "\u25c8", component: Overview },
  { id: "phonology",    title: "Phonology",          icon: "\u25ce", component: Phonology },
  { id: "grammar",      title: "Grammar",            icon: "\u25c9", component: Grammar },
  { id: "prepositions", title: "Prepositions",       icon: "\u25c2", component: Prepositions },
  { id: "adjectives",   title: "Adjectives",         icon: "\u25eb", component: Adjectives },
  { id: "lexicon",      title: "Lexicon",             icon: "\u25c7", component: Lexicon },
  { id: "questions",    title: "Questions",           icon: "\u25cb", component: Questions },
  { id: "conjunctions", title: "Conjunctions",        icon: "\u25be", component: Conjunctions },
  { id: "timewords",    title: "Time Words",          icon: "\u25d0", component: TimeWords },
  { id: "verbs",        title: "Verbs",               icon: "\u25b7", component: Verbs },
  { id: "seasons",      title: "Seasons",             icon: "\u25d1", component: Seasons },
  { id: "sentences",    title: "Example Sentences",  icon: "\u25cc", component: Sentences },
  { id: "writing",      title: "Writing System",     icon: "\u25c8", component: Writing },
  { id: "culture",      title: "Culture & Notes",    icon: "\u25cd", component: Culture },
];

export default function KaloriReference() {
  const [active, setActive] = useState("overview");
  const current = SECTIONS.find(s => s.id === active);
  const Component = current.component;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0e1117; color: #d4cfc7; font-family: 'Crimson Pro', Georgia, serif; min-height: 100vh; }
        .app { display: flex; min-height: 100vh; max-width: 1100px; margin: 0 auto; }
        .sidebar { width: 200px; flex-shrink: 0; padding: 2.5rem 1.2rem; border-right: 1px solid #2a2f3a; display: flex; flex-direction: column; gap: 0.2rem; position: sticky; top: 0; height: 100vh; overflow-y: auto; }
        .lang-title { font-family: 'Cinzel', serif; font-size: 1.4rem; font-weight: 600; color: #c9b99a; letter-spacing: 0.08em; margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid #2a2f3a; }
        .nav-btn { background: none; border: none; color: #7a7a8a; font-family: 'Crimson Pro', serif; font-size: 0.95rem; padding: 0.5rem 0.8rem; text-align: left; cursor: pointer; border-radius: 4px; display: flex; align-items: center; gap: 0.6rem; transition: color 0.2s, background 0.2s; width: 100%; }
        .nav-btn:hover { color: #c9b99a; background: #1a1f2a; }
        .nav-btn.active { color: #c9b99a; background: #1e2330; font-weight: 600; }
        .main { flex: 1; padding: 3rem 3.5rem; overflow-y: auto; }
        .section-header { display: flex; align-items: baseline; gap: 1rem; margin-bottom: 2.5rem; padding-bottom: 1rem; border-bottom: 1px solid #2a2f3a; }
        .section-title { font-family: 'Cinzel', serif; font-size: 1.6rem; font-weight: 400; color: #c9b99a; letter-spacing: 0.06em; }
        p { font-size: 1.05rem; line-height: 1.7; color: #b8b4ae; margin-bottom: 0.8rem; }
        h3 { font-family: 'Cinzel', serif; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.12em; color: #8a9ab5; text-transform: uppercase; margin: 2rem 0 0.8rem; }
        h3:first-child { margin-top: 0; }
        tr:hover td { background: #161b25; }
        @media (max-width: 700px) { .app { flex-direction: column; } .sidebar { width: 100%; height: auto; position: static; flex-direction: row; flex-wrap: wrap; padding: 1rem; } .main { padding: 1.5rem; } }
      `}</style>
      <div className="app">
        <nav className="sidebar">
          <div className="lang-title">K\u00e4lori</div>
          {SECTIONS.map(s => (
            <button key={s.id} className={"nav-btn" + (active === s.id ? " active" : "")} onClick={() => setActive(s.id)}>
              <span style={{ fontSize: "0.7rem", opacity: 0.7 }}>{s.icon}</span>{s.title}
            </button>
          ))}
        </nav>
        <main className="main">
          <div className="section-header">
            <span style={{ fontSize: "1rem", color: "#4a5568" }}>{current.icon}</span>
            <h2 className="section-title">{current.title}</h2>
          </div>
          <Component />
        </main>
      </div>
    </>
  );
}