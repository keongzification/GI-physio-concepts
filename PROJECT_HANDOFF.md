# Project Handoff v1 — Physiology Quest

## Project Summary
This project is a gamified physiology learning app hosted on GitHub Pages (single-page app in `index.html`).

Current scope includes:
- Main page (roadmap-style starter)
- Unit 1: Lessons 1–3 playable
- Left sidebar with Save/Load and Concept Inventory
- Concepts collection animations
- Quick Fire round with reinforcement of wrong questions
- Lesson completion celebration screen

---

## Tech Stack
- Plain HTML/CSS/JavaScript (no framework)
- Persistent storage via `localStorage`
- Hosted on GitHub Pages

---

## Core UI/UX Rules (agreed)
- **Fact/Check title font**: 18px, black
- **Content font**: large readable style (dark blue)
- **Submit buttons**: full-width bar with centered text
- Feedback appears on current screen (not separate pages)
- Typical attempt flow:
  - Correct: success + Continue
  - 1st wrong: Try again
  - 2nd wrong: show feedback + Continue

---

## Sidebar Features
- Message: **“Always SAVE your progress!!”**
- Buttons:
  - Main Page
  - Save Game
  - Load Game
- Concept Inventory `(X)` opens modal with currently collected concepts only

---

## Main Page Logic (current)
- Unit 1 active
- Lessons shown:
  - Lesson 1 (ready)
  - Lesson 2 (ready)
  - Lesson 3 (ready)
  - Lesson 4 (placeholder / coming soon)
- Unit 2–4 shown as locked placeholders
- Lesson completion status persists (e.g., completed labels)

---

## Save/Load
- Uses `localStorage`
- Saves user progress state (lesson/step/completion/concepts/etc.)
- Works per browser/device/session (not cloud account sync)

---

## Lesson 1 (implemented)
- Facts 1–2
- Checks 1–4
- Quick Fire
- Wrong-question review
- Concepts 1-1 to 1-3
- Celebration and back to main page

---

## Lesson 2 (implemented)
- Facts 1–2
- Check 1 (3-column sequence matching)
- Quick Fire (Lesson 2 + Lesson 1 cards)
- Wrong-question review
- Concepts 1-4 to 1-6
- Celebration and back to main page

---

## Lesson 3 (implemented)
- Fact 1
- Check 1 (multi-select local signals)
- Fact 2
- Check 2 (matching)
- Pharmacology popup after Check 2:
  - Concepts 1-7 and 1-8 collection
  - Ding sound effect via Web Audio API
- Fact 3
- Check 3 (autonomic neurotransmitter matching)
- Check 4 (branched pathway builder with:
  - Reset (undo one step)
  - Reset All
  - wrong-slot red highlight on submit)
- Quick Fire (Lesson 3 + Lesson 1 + Lesson 2 cards)
- Wrong-question review
- Concepts 1-9 to 1-12
- Celebration and back to main page

---

## Check 4 (Lesson 3) Correct Mapping
### Left column
1. Digested products  
2. EC cells  
3. IPANs  
4. Interneurons  
5. Motor and secretomotor neurons  
Then downward arrow to **Motility and secretion**

### Right branch
- Top-right: Local signal (arrow to top-left)
- Mid-right: Stretch of the GI wall (arrow to left #3)
- Bottom-right: Extrinsic signal (arrows to left #4 and #5)

---

## Quick Fire Rules
- Consistent across lessons
- One attempt per card
- If wrong: immediate feedback + Continue
- After base deck ends: show **Review questions you got wrong** round

---

## Concept Inventory Logic
- Only displays concepts collected so far
- Updates dynamically during collection
- Used for future unlock conditions (planned)

---

## Known Next Priorities
1. Expand Lesson 4 content/mechanics
2. Finalize full roadmap visual style
3. Implement Unit-level unlock logic:
   - Complete Unit 1 to unlock Unit 2, etc.
4. Implement Lesson 5 unlock condition:
   - unlock only after collecting all required concepts from Lessons 1–4
5. Optional: split single file into `index.html`, `style.css`, `script.js`

---

## Operational Notes
- If blank page appears after paste, check:
  1. `index.html` name and branch
  2. GitHub Pages source settings
  3. browser hard refresh
  4. browser console errors

- This handoff file can be pasted into future chats for continuity.
