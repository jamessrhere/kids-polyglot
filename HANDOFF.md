# Kids' Polyglot Language Studio — AI Handoff Board

> **How this file works:** Both **Grok** (idea clarifier, planner, word-pack generator) and **Claude** (heavy coding, refactoring, QA) read this file before touching `index.html`, then replace or update their section below so neither one loses context. Keep notes short and concrete.

---

## 1. Standing Rules (Do Not Break)
- **Owner & Kids:** Built for James Chaj and his three older kids:
  - Son: age 8 (turning 9 on Jan 1, 2027)
  - Daughter: age 5 (turning 6 on Dec 30, 2026)
  - Little one: age 3 (turned 3 in Sept 2026)
- **Languages (priority order):**
  1. **Latin American Spanish ONLY** (Mexican / Latin American usage). **ZERO Spain Spanish** (never `vosotros`, `coche`, `zumo`, `ordenador`, `vale`).
  2. **Japanese** (everyday + anime-friendly, with Kana, Romaji, and Polite vs. Casual/Anime notes).
  3. **French** (with Spanish → French cognate bridges).
  4. **German** (with English cognate bridges and simple word-order notes).
- **Method:** Real polyglot techniques — high-frequency chunks, sentence skeletons (slot-swapping), comprehensible input, slow/normal audio shadowing, Spanish→French laddering, per-kid spaced repetition (1, 3, 7, 14 days), and short 5–10 minute daily sessions.
- **Architecture:** Single-file, 100% offline `index.html` (zero external CDNs, fonts, or libraries). Mobile-first for iPhone Safari (inputs ≥ 16px so iOS never auto-zooms). Preserve `/*__DATA_START__*/.../*__DATA_END__*/` and `/*__PROGRESS_START__*/.../*__PROGRESS_END__*/` markers and use replacer callbacks `() => ...` when generating downloaded HTML backups.

---

## 2. Current Snapshot (v2 — Dec 26, 2026)
- **File:** `kids-polyglot-studio.html` (rename to `index.html` in GitHub Pages repo)
- **Built-in content:** 120 phrases (48 ES, 28 JA, 24 FR, 20 DE), 22 parent-kid mini-conversations (9 ES, 6 JA, 4 FR, 3 DE), 24 Sentence Builder frames × 7 slots (168 combinations).
- **Active features:** Kid Profile switcher (`All`, `Son 8–9`, `Daughter 5–6`, `Little One 3`), Today's 5 Min, Age 3 Picture Mode, Age 5–6 Listen & Tap, Age 8–9 Role-Play & Spanish→French Cognate Detective, Sentence Builder (Slot-Swapper), Flashcards with per-kid 1/3/7/14-day SRS, and Update with Grok JSON importer + permanent HTML download.

---

## 3. Notes: Grok → Claude
*(Grok: write what you and James brainstormed, new feature specs, or bugs James noticed. Erase old completed items once Claude confirms them.)*

- **Ready for v2 review:** Please verify the new Sentence Builder tab, per-kid SRS, Today's 5 Min, and the three age modes on mobile viewport, and note any polish items for v3.

---

## 4. Notes: Claude → Grok
*(Claude: summarize what you just changed/fixed, any schema changes, and what new word/conversation packs or ideas James & Grok should plan next.)*

- *(Waiting for first handoff after v2 review.)*
