# Kälori — Language Studio

A combined reference app and interactive word map for the Kälori constructed language.

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Project structure

```
kalori/
├── src/
│   ├── data/
│   │   └── kalori.json        ← Single source of truth for everything
│   ├── components/
│   │   ├── Reference.jsx      ← Language reference (phonology, grammar, lexicon…)
│   │   ├── WordMap.jsx        ← Interactive D3 word map
│   │   └── AddWord.jsx        ← Add-word form
│   ├── App.jsx                ← Root app, tab navigation, shared state
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## The data file: kalori.json

Everything lives in `src/data/kalori.json`. The shape is:

```json
{
  "meta":          { ... },        // Language overview metadata
  "phonology":     { ... },        // Vowel and consonant tables
  "categories":    [ ... ],        // Word categories with display colors
  "relationTypes": [ ... ],        // Connection types for the word map
  "words":         [ ... ],        // All lexical entries
  "links":         [ ... ],        // Connections between words
  "notes":         { ... },        // Per-word notes, keyed by word id
  "sentences":     [ ... ]         // Example sentences
}
```

### Word entry shape

```json
{
  "id":        "kävalu",          // Unique identifier (no spaces)
  "label":     "kävalu",          // Kälori word as displayed
  "en":        "snow",            // English gloss
  "cat":       "nature",          // Category id (must match categories[].id)
  "builtFrom": "kä- + va + lu",   // Optional: morphological origin
  "note":      "..."              // Optional: free-text note
}
```

### Link entry shape

```json
{
  "id":     "lk001",              // Unique identifier
  "source": "käva",               // Word id
  "target": "kävalu",             // Word id
  "type":   "morphological"       // Must match relationTypes[].id
}
```

## How to add content

### In the app (session only)

- Use **+ Add word** in the top bar to add new words through a form
- Words added this way live in memory until you **Export JSON** and save the file

### Permanently (via file)

Edit `src/data/kalori.json` directly. The app reloads automatically (Vite HMR).

### With Claude Code

Open the project folder in Claude Code and ask things like:

- *"Add these five new nature words: ..."*
- *"Connect väni and väro with a conceptual link"*
- *"Add a new category called 'particles' with color #a4c4b4"*
- *"Add a sentences section entry: ..."*
- *"List all words that don't have any connections yet"*

Claude Code will edit `kalori.json` directly. Check the diff in git before committing.

## Exporting in-session edits

Click **↓ Export JSON** in the top bar. This downloads the current in-memory state
(including any words/connections you added via the form) as `kalori.json`.
Replace `src/data/kalori.json` with the downloaded file to make changes permanent.

## Git workflow (recommended)

```bash
git init
git add .
git commit -m "Initial Kälori setup"
```

After each editing session (by you or Claude Code), commit with a meaningful message:
```bash
git add src/data/kalori.json
git commit -m "Add water-family words; connect käro → käva"
```
