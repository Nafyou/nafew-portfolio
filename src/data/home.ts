// ─────────────────────────────────────────────────────────────
// The home-page words live in home.json next to this file.
// Easiest way to change them: run `npm run dev`, click "✎ Edit" in the corner,
// then click any text on the page and type. It saves straight into home.json.
//
// Sections appear on the page in this order:
//   hero (+ proof strip) → experience (src/content/experience) → now (+ src/content/projects)
//   → teaching (+ notes with placement: teaching) → notes (src/content/notes) → contact
//
// In home.json, story captions may use <strong> for the orange highlight.
// ─────────────────────────────────────────────────────────────
import data from './home.json';

export const home = data;
export const HOME_FILE = 'src/data/home.json';
