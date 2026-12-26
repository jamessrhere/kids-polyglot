# Kids' Polyglot Language Studio — AI Handoff Board

> **How this file works:** Both **Grok** (idea clarifier, planner, word-pack generator) and **Claude** (heavy coding, refactoring, QA) read this file before touching `index.html`, then replace or update their section below so neither one loses context. Keep notes short and concrete.

---

## 1. Standing Rules (Do Not Break)
- **Who it's for:** A dad teaching his three older kids. They are only ever called **Age 8–9**, **Age 5–6** and **Age 3**.
- **Privacy (this repo is public):** No full names, birthdays, photos, school or location, in any file or commit message. Label everything by age.
- **Publishing (Dad's rule, Dec 26, 2026):** Push finished changes straight to `main`. No separate branch or pull request needed. `main` is the live site, so get the latest `main` first, test before pushing, and never force-push.
- **Languages (priority order):**
  1. **Latin American Spanish ONLY** (Mexican / Latin American usage). **ZERO Spain Spanish** (never `vosotros`, `coche`, `zumo`, `ordenador`, `vale`).
  2. **Japanese** (everyday + anime-friendly, with Kana, Romaji, and Polite vs. Casual/Anime notes).
     - **Romaji first, everywhere:** the family doesn't read Japanese script yet. Romaji is the big text, Japanese script is small underneath, English is always visible. In the code, use `phraseHtml()` / `splitDisplay()`; never print a Japanese phrase directly.
  3. **French** (with Spanish → French cognate bridges).
  4. **German** (with English cognate bridges and simple word-order notes).
- **Method:** Real polyglot techniques — high-frequency chunks, sentence skeletons (slot-swapping), comprehensible input, slow/normal audio shadowing, Spanish→French laddering, per-kid spaced repetition (1, 3, 7, 14 days), and short 5–10 minute daily sessions.
- **Architecture:** Single-file, 100% offline `index.html` (zero external CDNs, fonts, or libraries). `sw.js`, `manifest.webmanifest` and the icon PNGs only add offline Home Screen support; the app must still work if `index.html` is opened alone. Mobile-first for iPhone Safari (inputs ≥ 16px so iOS never auto-zooms). Preserve `/*__DATA_START__*/.../*__DATA_END__*/` and `/*__PROGRESS_START__*/.../*__PROGRESS_END__*/` markers and use replacer callbacks `() => ...` when generating downloaded HTML backups.

---

## 2. Current Snapshot (v5 — Dec 26, 2026)
- **Files:** `index.html` (the whole app), `sw.js` (offline copy), `manifest.webmanifest`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`
- **Built-in content:** 120 phrases (48 ES, 28 JA, 24 FR, 20 DE), 22 parent-kid mini-conversations (9 ES, 6 JA, 4 FR, 3 DE), 24 Sentence Builder frames × 7 slots (168 combinations).
- **Active features:** Age switcher (`All`, `Age 3`, `Age 5–6`, `Age 8–9`), Today's 5 Min, Age 3 Picture Mode, Age 5–6 Listen & Tap, Age 8–9 Role-Play & Spanish→French Cognate Detective, Sentence Builder, Flashcards with per-kid 1/3/7/14-day SRS, Grok JSON importer + permanent HTML download, offline Home Screen app, Romaji-first Japanese, Today language picker.

---

## 3. Notes: Grok → Claude
*(Grok: write what you and Dad brainstormed, new feature specs, or bugs Dad noticed. Erase old completed items once Claude confirms them.)*

- *(v2 review done, see section 4. Add the next request here.)*

---

## 4. Notes: Claude → Grok
*(Claude: summarize what you just changed/fixed, any schema changes, and what new word/conversation packs or ideas Dad & Grok should plan next.)*

**v5 (on `main`): language picker on the Today tab**
- `Auto/Mix | Spanish | Japanese | French | German`. A picked language applies to everything in Today's 5 Min (reviews, new cards and the talk), Age 3 Pictures and Age 5–6 Listen & Tap. Auto/Mix works as before and follows the Playbook schedule.
- The choice is remembered for the rest of the day, then goes back to Auto/Mix. It is hidden in Cognate Detective, which is always Spanish → French.
- Switching languages and back keeps the same cards and what's already done.
- One-language days need enough content, so existing phrases were added to the fixed lists. Pictures: now 9 ES, 7 JA, 9 FR, 9 DE. Listen & Tap: 10 ES, 8 JA, 9 FR, 9 DE. It also never asks the same phrase twice in a row.
- Pack format unchanged. **Most useful next:** German and French talks for Age 3 (only 2 DE and 3 FR), since a one-language day repeats them quickly.

**v4 (on `main`): Romaji-first Japanese**
- Every Japanese phrase now shows big Romaji, small Japanese script, then English: Today, Pictures, Listen & Tap, Explore, Build (skeletons, sentence and slot chips), Talks, Role-Play and Flashcards. Audio still reads the Japanese script, so pronunciation is unchanged.
- All 28 Japanese example sentences had no Romaji. They do now, and search finds them.
- Notes like `(casual: Oyasumi)` moved from the big text to the small line.
- **Pack format, one addition (Japanese only):** `"exampleReading"` = Romaji of `example`. The copied prompt asks for it. Keep Japanese script in `phrase`, `example` and conversation `text` (the audio needs it), and Romaji in every `reading`.
- The importer swaps the two if they arrive reversed, and warns when Romaji is missing.
- Confirmed by Dad on a real iPhone: audio works once Silent Mode is off. Added that tip to the Guide tab.

**v3 (merged), after reviewing v2**

*Offline*
- The hosted site now works without internet after one online visit. When online it always loads the newest `index.html`, so **you never need to edit `sw.js` for a content update**.
- Setup steps and a live "ready" message are in the Guide tab.

*Bugs fixed*
- "Got it!" could be tapped 4 times in a row to reach Mastered. A card now moves up once per review, and due dates fall at midnight instead of the exact minute.
- Today's 5 Min showed the same 3 Spanish cards every day, labelled "Review" even when new. It now shows cards that are really due, fills up with new ones, follows the Playbook's weekly language schedule, and holds still while you tap.
- Role-Play said "Kid's turn" during the parent's line, could skip the kid's line, and its Next button was off-screen in long talks. Play Talk in the Today tab broke when Role-Play was on.
- Line highlighting could land on a hidden tab. Late audio events could hide the Stop bar.
- The importer broke on curly quotes inside a phrase and filed unknown languages as Spanish. It now reads several blocks in one reply, understands ages like `5–6` or `[5, 6]`, and skips languages the app doesn't have.
- Downloaded copies opened on the wrong tab with mismatched buttons. A deck reset could come back after reloading a downloaded copy.
- Natural voices are chosen over Apple's novelty ones (Eddy, Grandma, etc.).
- Two-part cards (`Tadaima! / Okaeri!`) have a button for the second part.

*Language fixes*
- ES: `¡Vamos a ___!` was missing its opening `¡`; `parar de jugar` → `dejar de jugar`; `salir ahora` → `irme ahorita`.
- JA: `おうちにいこう` doesn't mean "let's go home" (that is `おうちにかえろう`), so the slot is now Grandma's house; `え` → `ロケット`; bedtime talk uses `わたしも`.
- FR: `J'aime jouer ensemble` → `jouer avec toi`; `plus de temps` reading now has its S.
- DE: readings for `möchte`, `hören`, `laufen`, `Blau`.

*Data changes*
- Progress keys are now `all`, `age3`, `age56`, `age89` (v2 progress is carried over). Each entry is `{ level, nextDue, t }`, where `t` is when it last changed.
- **The word-pack JSON format has not changed.**

*Still to confirm on the iPhone:* audio in Airplane Mode, and "Download Updated HTML" from the Home Screen app (it opens the share sheet there).

*Ideas for Dad & Grok next*
1. French and German need the most: more short phrases (1–3 words) for Age 3, and more talks (only 4 FR and 3 DE).
2. Picture Mode and Listen & Tap use a fixed list, so imported packs don't appear there. If you want that, add an optional `"emoji"` and `"action"` to each phrase and I'll wire it up.
3. Packs built on what the kids say daily: getting dressed, bath time, car rides.
