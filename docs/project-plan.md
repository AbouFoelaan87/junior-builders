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
| **Content** | The chapters — written in Markdown, one file per chapter | Chapter 0.1 done ✅ |
| **Style Guide** | The rules that make every chapter consistent | Done ✅ |
| **Website** | The product kids actually use — slide navigation, progress, assignments | Not started ❌ |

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

## The Build Sequence

### Phase 0 — Foundation ← We are here
- [x] Chapter 0.1 written
- [x] Style guide drafted
- [ ] Agree on book name
- [ ] Answer the 4 open questions above
- [ ] Write Chapter 0.2
- [ ] Write Chapter 0.3

### Phase 1 — Set Up the Project
- [ ] Create GitHub repository (named after the book)
- [ ] Add `CLAUDE.md` (the style guide) to the root
- [ ] Set up Next.js project with Tailwind
- [ ] Create folder structure (see below)
- [ ] First commit and deploy to Vercel (even if empty)

### Phase 2 — Build the Core Website
- [ ] Slide navigation component (Next / Back buttons, slide counter)
- [ ] Progress bar across the top
- [ ] Chapter list / home page
- [ ] Assignment slide component (with checkbox for honour system)
- [ ] "Chapter complete" screen

### Phase 3 — Add Content
- [ ] Convert Chapter 0.1 Markdown into the website format
- [ ] Add all screenshots and images
- [ ] Add Chapter 0.2 and 0.3
- [ ] Test the full flow end to end

### Phase 4 — Test With Your Son
- [ ] Walk him through it without explaining anything
- [ ] Watch where he gets confused — those are the chapters to fix
- [ ] Collect his feedback: what was fun? what was boring? where did he want to stop?
- [ ] Iterate on the content based on what you learn

### Phase 5 — Scale (after MVP is validated)
- [ ] Add Part 1 chapters
- [ ] Add gamification (XP, badges, streaks)
- [ ] Custom domain
- [ ] Consider opening to other kids

---

## Folder Structure (for the Repository)

```
/
├── CLAUDE.md                  ← The style guide. Claude reads this automatically.
├── README.md                  ← What this project is and how to run it
├── /content
│   └── /chapters
│       ├── 0-1.md             ← Chapter content files
│       ├── 0-2.md
│       └── 0-3.md
├── /public
│   └── /images                ← Screenshots and illustrations
├── /src
│   ├── /components
│   │   ├── Slide.jsx          ← Single slide display
│   │   ├── ProgressBar.jsx    ← Top progress indicator
│   │   ├── Assignment.jsx     ← Assignment slide with checkbox
│   │   └── ChapterComplete.jsx
│   └── /pages
│       ├── index.jsx          ← Chapter list / home
│       └── /chapter
│           └── [id].jsx       ← Dynamic chapter page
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
