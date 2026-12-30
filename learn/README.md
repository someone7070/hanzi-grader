# Hanzi Memes v001
Browser PWA and Node.js CLI share core-v001.mjs. Run `node cli.mjs` for command discovery or `node cli.mjs '{"command":"state"}'`. Set HANZI_STATE to choose a local state file. Browser and CLI storage are separate; export/import transfers data. Demo only; private deck is not bundled. No runtime AI dependency. Character drawing and animation deferred.
## v005
Default dataset: 3000 frequency-ranked cards from v010 with 81 validated edits. Browser and CLI load data-v005.json. Original files retained in ~/incoming. Progress keyed by Hanzi.

## v006 handwriting prototype
Handwriting mode uses 3000 unmodified reference JSON files from hanzi-writer-data 2.0.1; see strokes/README.md and ARPHICPL.TXT. No runtime third-party JavaScript dependency. Canvas supports pointer input, tracing, recall, undo, clear, demonstration and approximate evaluation. Coordinates normalized to [0,1], top-left origin; ordered arc-length resampling with provisional mean distance threshold 0.12. Not a general handwriting recognizer. Previously fetched references cached, not all 3000 preloaded. Drawing attempts are not persisted.
AI interface: node drawing-cli.mjs '{"command":"help"}'; template and evaluate accept hanzi and evaluate accepts strokes. Shared handwriting.mjs is inlined in index.html for browser; update both when changing it. Existing learner CLI remains unchanged. Tests: exact reference, empty drawing, reversed strokes for 的; JS syntax checks. Device interaction not yet verified.
