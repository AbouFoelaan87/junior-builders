# Project Plan — Junior Builders
### Kids Coding Education Website · Built by Yassine + Claude

---

## The Big Picture

We are building a **kids' coding education website** — a structured, slide-based course that teaches children aged 10–13 how computers and software work, using analogies, examples, and hands-on assignments. No prior knowledge required.

The MVP covers Part 0 (3 chapters). Once tested with a real 12-year-old and confirmed to work, the project scales to cover the full curriculum and potentially launches for other kids worldwide.

---

## What We Are Actually Building

Three things that work together:

| Layer | What it is | Status |
|-------|-----------|--------|
| **Content** | The missions — written in Markdown, one file per mission | Mission 0-1 done ✅ |
| **Style Guide** | The rules that make every mission consistent | Done ✅ |
| **Website** | The product kids actually use — step navigation, XP, assignments | In progress 🔨 |

---

## The Documents We Have — What They Are For

### `style-guide.md`
**What it is:** The rules for writing every chapter — tone, structure, analogy system, formatting, what not to do.

**Where it lives:** In the GitHub repository as `CLAUDE.md` in the root folder.

**Why CLAUDE.md specifically:** When we use Claude Code to build or extend this project, Claude reads `CLAUDE.md` automatically at the start of every session. This means every time we use AI to write a new chapter or build a new feature, it already knows our rules — we don't have to re-explain them. It serves double duty: human reference document + AI instruction set.

### `chapter-0-1.md` (and future chapter files)
**What it is:** The actual content — one Markdown file per chapter.

**Where it lives:** In the repository under `/content/chapters/`

**Why Markdown:** Clean, portable, readable. Easy to edit. Easy to convert into web pages. The website reads these files and renders them as slides.

---

## Decisions We Need to Make Before Building

These are open questions. We resolve them before writing a single line of code.

### 1. 🔴 Book / Project Name (Urgent)
We are not using the word "Bible." We need a name that:
- Sounds exciting to a kid
- Works in English globally
- Reflects building / creating / coding

Suggestions to consider:
- **Build It** — simple, direct, action-oriented
- **The Builder's Handbook** — keeps the spirit, loses the religious word
- **Code Kids** — clear but possibly generic
- **The Builder's Playbook** — playbook is sports-oriented, kid-friendly
- **Junior Builders** — clear audience signal

This affects the domain name, the repo name, and every piece of content. Decide first.

### 2. 🟡 How Do Slides Work on the Website?
Two options:
- **Click to advance** — one slide fills the screen, kid clicks Next. Feels like a game or presentation. More focused, less overwhelming.
- **Scroll** — all slides on one page, kid scrolls through. Simpler to build.

Recommendation: Click to advance. Matches the "not overwhelming" goal and enables the progress bar naturally.

### 3. 🟡 How Does the Assignment Gate Work?
The assignment at the end of each chapter is meant to unlock the next chapter. Three options for MVP:

- **Honour system** — kid reads the steps, checks a box saying "done." Simple. No verification. Good for MVP.
- **Type-in answer** — kid types one key word or phrase to confirm completion. Slight friction, more engagement.
- **Screenshot upload** — kid uploads a screenshot of their terminal output. Most rigorous, hardest to build for MVP.

Recommendation: Honour system for MVP. Add verification in a later version.

### 4. 🟡 Progress Tracking — Where Is It Stored?
The progress bar needs to remember which chapters the kid completed.

- **Local storage** — saved in the browser on that device. No account needed. Simple for MVP. Downside: if they switch device or clear browser, progress resets.
- **Account / database** — kid has a login, progress saved to a database. Better experience. Significantly more work to build.

Recommendation: Local storage for MVP. Accounts in a later version.

### 5. 🟢 Tech Stack (Mostly Decided)
Based on what you already know from the course:

| Tool | Purpose |
|------|---------|
| Next.js | Website framework |
| Tailwind CSS | Styling |
| GitHub | Version control + code storage |
| Vercel | Deployment (free tier) |
| Markdown files | Chapter content |

No database for MVP. No authentication for MVP. Keep it as simple as possible.

---

## Standard Mission Flow — Every Mission Follows This Pattern

Every mission a kid completes goes through exactly three screen types, in order:

```
Step 1..N  →  Assignment Slide  →  Congratulations Screen
```

### Screen 1 — Regular Steps (repeated for each step)
- Sticky header: X button (exit), "JUNIOR BUILDERS" title, step counter pill ("3 / 10")
- Progress bar at top of header — fills as steps advance
- Content card: level badge, headline, body text, optional image block, optional analogy block
- Sticky footer: Back button (secondary) + Next button (primary, gold)
- Steps are split from the markdown file on `---`

### Screen 2 — Assignment Slide (always the final step)
- "BOSS LEVEL: ASSIGNMENT [N]" badge
- Mission title + short description
- Numbered checklist — each item has a toggle, must be checked in order
- "REWARDS PENDING VERIFICATION" badge shown until all items checked
- "CHAPTER COMPLETE" button (full-width, gold) — disabled until all items checked

### Screen 3 — Congratulations Screen (shown after "CHAPTER COMPLETE" is clicked)
- Full-screen celebration layout — no footer
- "MISSION COMPLETE!" headline (gold, Anybody 900, uppercase)
- XP earned — large gold number, prominent and centred
- Total XP so far + current level/rank (read from Zustand progress store)
- Motivational line (e.g. "You've levelled up your builder skills.")
- "BACK TO MISSIONS" primary button → redirects to home (chapter list)
- Triggers: addXP(missionXP) and completeChapter(id) in the Zustand progress store

**This 3-screen flow is non-negotiable. Every mission must end with the Congratulations Screen. There are no exceptions.**

---

## XP and Level Structure

| Level | Name | XP Range | Rank earned |
|-------|------|----------|-------------|
| 0 | Your Builder's Kit | 0–400 XP | Apprentice Builder |
| 1 | How Software Works | 401–1400 XP | Junior Builder |
| 2 | How AI Works | 1401–2600 XP | AI Explorer |
| 3 | Building with AI | 2601–4000 XP | Pro Builder |

XP per mission (based on length):
- Short mission (~15 mins) → 100 XP
- Medium mission (~20 mins) → 150 XP
- Long mission (30+ mins) → 250–350 XP

XP is awarded only when the full mission is completed — all assignment items checked, "CHAPTER COMPLETE" clicked. The XP value for each mission is defined in its markdown frontmatter.

The progress bar on the home/chapter list page reflects the kid's current XP and level, read from the Zustand progress store. This will be replaced with real database persistence once auth is built.

---

## The Build Sequence

### Phase 0 — Foundation ✅ Done
- [x] Mission 0-1 written
- [x] Style guide drafted
- [x] Project named: Junior Builders
- [x] Decided: click-to-advance steps, honour system assignment, Zustand for progress (DB later)

### Phase 1 — Project Setup ✅ Done
- [x] Next.js + Tailwind scaffolded
- [x] CLAUDE.md, CLAUDE.examples.md, design system, style guide in place
- [x] ESLint, Prettier, Husky, TypeScript strict mode configured
- [x] Folder structure established (feature-based)
- [x] Chapter list / home page built

### Phase 2 — Mission Reader ✅ Done
- [x] Regular step screen (header, content card, footer nav)
- [x] Assignment slide (checklist, completion button)
- [x] Congratulations screen (XP earned, total XP, rank, back to missions)
- [x] Zustand progress store (currentXP, currentLevel, completedMissions)
- [x] Progress bar on home page wired to Zustand store
- [x] End-to-end flow tested: step through → assignment → congratulations → home

### Phase 3 — Content
- [ ] Mission 0-2 written and added
- [ ] Mission 0-3 written and added
- [ ] All images and illustrations added
- [ ] Full flow tested end to end

### Phase 4 — Auth + Database
- [ ] NextAuth.js login and signup pages
- [ ] Prisma schema: User, MissionCompletion
- [ ] Replace Zustand progress store with real DB persistence
- [ ] XP and completion data saved per user

### Phase 5 — Test With Your Son
- [ ] Walk him through it without explaining anything
- [ ] Watch where he gets confused — those are the missions to fix
- [ ] Collect feedback: what was fun? what was boring? where did he want to stop?
- [ ] Iterate on content and UX

### Phase 6 — Scale (after MVP validated)
- [ ] Add Level 1 missions (How Software Works)
- [ ] Custom domain
- [ ] Deploy to Vercel with production database
- [ ] Consider opening to other kids

---

## Folder Structure

```
/
├── CLAUDE.md                        ← Rules for Claude Code. Loads automatically every session.
├── CLAUDE.examples.md               ← Code examples. Load manually for complex tasks.
├── README.md
├── /docs
│   ├── design-system.md             ← All colours, fonts, components. Read before any UI work.
│   ├── junior-builders-style-guide.md ← Rules for writing mission content.
│   └── project-plan.md              ← This file. Roadmap and decisions.
├── /content
│   └── /chapters
│       ├── 0-1.md                   ← Mission content files (Markdown, steps split by ---)
│       ├── 0-2.md
│       └── 0-3.md
├── /public
│   └── /images                      ← Screenshots and illustrations
├── /src
│   ├── /app                         ← Next.js App Router pages
│   │   ├── page.tsx                 ← Home / chapter list
│   │   ├── /auth
│   │   │   ├── /login/page.tsx
│   │   │   └── /signup/page.tsx
│   │   └── /chapter/[id]/page.tsx   ← Mission reader page
│   ├── /features
│   │   └── /chapters
│   │       ├── /components          ← StepContent, AssignmentSlide, CongratsScreen, etc.
│   │       ├── /services            ← chapter.service.ts, xpCalculation.ts
│   │       ├── /hooks               ← useChapterReader.ts
│   │       └── types.ts
│   ├── /shared
│   │   └── /components              ← HeaderBar, Button, etc.
│   └── /lib
│       ├── prisma.ts                ← Database client
│       └── progress.store.ts        ← Zustand XP/progress store (temporary, replaced by DB later)
└── package.json
```

---

## The First Thing We Do After Agreeing on a Name

1. Create the GitHub repository
2. Copy `CLAUDE.md` into the root
3. Run `npx create-next-app` to scaffold the project
4. Push to GitHub and connect to Vercel
5. Confirm the empty site is live at a Vercel URL

Everything else builds on top of that foundation.

---

## Success Criteria for the MVP

The MVP succeeds if:
- Your son completes all 3 chapters of Part 0 without you explaining anything to him
- He asks what comes next
- At least one concept clicks because of an analogy, not despite one
