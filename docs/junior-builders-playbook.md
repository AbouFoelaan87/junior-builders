# Junior Builders — Project Playbook
### Your working reference for building and maintaining Junior Builders
*Stack: Next.js + TypeScript + Tailwind + Prisma + Supabase + Zod + TanStack Query + Vercel*

---

> **How to use this document:** Keep this open whenever you work on Junior Builders.
> Follow Phase 0–4 in order when setting up. After that, jump to whatever you need.
> This is your single source of truth for how this project is built and maintained.

---

## What We Are Building

**Junior Builders** is a kids' coding education website for children aged 10–13.
Content is taught through step-based missions — one concept per screen, click to advance.
Built locally first, deployed on Vercel when ready.

**The three things that make it work:**
- Content (Markdown mission files in `/content/chapters/`)
- Style guide (writing rules in `/docs/junior-builders-style-guide.md`)
- Website (Next.js app built with the design system in `/docs/design-system.md`)

---

## Tech Stack

| Purpose | Tool |
|---------|------|
| Framework | Next.js (App Router) |
| Styling | Tailwind CSS |
| Fonts | Anybody + Plus Jakarta Sans (Google Fonts) |
| Icons | Material Symbols Outlined |
| Authentication | NextAuth.js |
| Database ORM | Prisma |
| Database | PostgreSQL via Supabase |
| State (server) | TanStack Query |
| State (client) | Zustand |
| Validation | Zod |
| Testing | Jest |
| Linting | ESLint + Prettier |
| Git hooks | Husky |
| Deployment | Vercel |
| AI partner | Claude Code (terminal) + Claude.ai (planning) |

---

## PHASE 0 — Project Documents (Done ✅)

These documents live in `/docs/` and must be read before any work:

| File | Read when |
|------|-----------|
| `CLAUDE.md` | Loaded automatically by Claude Code every session |
| `CLAUDE.examples.md` | Load manually for auth, forms, complex state, data validation |
| `design-system.md` | Building or modifying any UI |
| `junior-builders-style-guide.md` | Writing or editing any mission content |
| `junior-builders-playbook.md` | Checking decisions, build sequence, or mission flow |
| `project-plan.md` | Checking roadmap, open decisions, or success criteria |

---

## PHASE 1 — Machine Setup (Do Once Per Machine)

### 1.1 Install Core Tools

**VS Code** → code.visualstudio.com → download for your OS → install with defaults

**Git** → git-scm.com → download → install with defaults EXCEPT:
- "Choosing the default editor" → select **Visual Studio Code**
- "Adjusting your PATH" → select **Git from the command line and also from 3rd-party software**

**Node.js** → nodejs.org → download the **LTS** version → install with defaults

**Verify everything works** — open terminal and run:
```bash
node --version    # should show v20.x.x
npm --version     # should show 10.x.x
git --version     # should show git version 2.x.x
```

---

### 1.2 Configure Git (One Time Only)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global init.defaultBranch main
```

---

### 1.3 VS Code Extensions

Install these from the Extensions panel in VS Code:
- `Prettier - Code formatter`
- `ESLint`
- `Prisma`
- `GitLens`

---

### 1.4 Install Claude Code

```bash
npm install -g @anthropic-ai/claude-code
claude --version
claude
```
Type `/login` and press Enter. Log in with your Anthropic account.

---

## PHASE 2 — Git Setup for Junior Builders

### 2.1 Initialise Git in the project folder

```bash
cd path/to/junior-builders
git init
git add .
git commit -m "chore: initial project setup"
```

---

### 2.2 Connect to GitHub (when ready)

1. Go to github.com → **+** → **New repository**
2. Name it: `junior-builders`
3. Leave everything empty → **Create repository**

```bash
git remote add origin https://github.com/YOUR-USERNAME/junior-builders.git
git push -u origin main
```

---

### 2.3 Commit Message Format — Conventional Commits

Every commit follows this format:
```
type(scope): description
```

| Type | When to use |
|------|------------|
| `feat` | New feature or page |
| `fix` | Bug fix |
| `refactor` | Code cleanup, no behaviour change |
| `chore` | Config, dependencies, maintenance |
| `docs` | Documentation or content only |
| `test` | Adding or updating tests |
| `style` | Formatting only |

**Good examples for this project:**
```bash
feat(missions): add mission reader page
feat(reader): build step navigation component
fix(header): align Junior Builders title to left edge
refactor(cards): extract MissionCard to shared component
chore: update dependencies
docs(content): add mission 0-1 markdown file
```

---

## PHASE 3 — Working on the Project

### 3.1 Daily workflow

```bash
# Start work
cd path/to/junior-builders
claude                          # open Claude Code — reads CLAUDE.md automatically

# During work — commit often
git add .
git commit -m "feat(scope): what you built"

# End of session
git push origin main            # once GitHub is connected
```

---

### 3.2 Always work on a branch for new features

```bash
git checkout -b feat/mission-reader    # create and switch to new branch
# ... build the feature ...
git add .
git commit -m "feat(reader): build step-by-step mission reader"
git checkout main
git merge feat/mission-reader
git branch -d feat/mission-reader      # clean up
```

---

### 3.3 Adding new mission content

1. Write the mission in Claude.ai following `/docs/junior-builders-style-guide.md`
2. Save the file as `/content/chapters/[level]-[mission].md` (e.g. `0-1.md`, `0-2.md`)
3. Add the mission metadata (title, description, XP, time) to the chapters data in `page.tsx`
4. Commit:
```bash
git add .
git commit -m "docs(content): add mission 0-2 setting up your workshop"
```

---

### 3.4 XP and Level Structure

| Level | Name | XP Range | Missions |
|-------|------|----------|---------|
| 0 | Your Builder's Kit | 0–400 XP | 3 missions |
| 1 | How Software Works | 401–1400 XP | ~4 missions |
| 2 | How AI Works | 1401–2600 XP | ~4 missions |
| 3 | Building with AI | 2601–4000 XP | ~4 missions |

**Rank titles by level:**
- Level 0 complete → **Apprentice Builder**
- Level 1 complete → **Junior Builder**
- Level 2 complete → **AI Explorer**
- Level 3 complete → **Pro Builder**

**XP per mission (based on length):**
- Short mission (~15 mins) → 100 XP
- Medium mission (~20 mins) → 150 XP
- Long mission (30+ mins) → 250–350 XP

XP is awarded only when the full mission is completed — all assignment items checked and "CHAPTER COMPLETE" clicked. The XP value for each mission is defined in its markdown frontmatter.

---

## PHASE 4 — Build Sequence

### What's done ✅
- Project scaffolded (Next.js + Tailwind + Prisma)
- CLAUDE.md, CLAUDE.examples.md, and all /docs files in place
- ESLint, Prettier, Husky, TypeScript strict mode configured
- Chapter list / home page built
- Design system applied

### What's next 🔨
1. **Mission 0-2 and 0-3 content** — written following the style guide
2. **Auth** — login and signup pages with NextAuth.js
3. **Database** — Prisma schema for users and progress
4. **Replace Zustand store with DB** — wire XP and completion to real user accounts
5. **Test with your son** — iterate on content and UX
6. **Deploy to Vercel**

---

## PHASE 5 — Standard Mission Flow (Every Mission, No Exceptions)

Every mission a kid completes goes through exactly **three screen types**, in order.
This is the non-negotiable flow. Every mission must end with the Congratulations Screen.

```
Regular Steps (1..N)  →  Assignment Slide  →  Congratulations Screen
```

**URL:** `/chapter/0-1` → reads `/content/chapters/0-1.md`
Steps are split from the markdown file on `---`. The final step is the assignment.

---

### Screen 1 — Regular Step

**Header (sticky):**
- Progress bar at the very top of the header (full width, h-2, fills as steps advance)
- Left: X icon button — exits back to chapter list
- Centre: "JUNIOR BUILDERS" title
- Right: Step counter pill — e.g. "3 / 10" — Anybody 800, gold text (#f1c100)

**Content (scrollable, max-w-3xl, centred):**
- Content card (bg #19194c, border 4px solid #2f2f62, shadow 0 8px 0 0 #151448)
- Inside card: level badge, headline title, body text, optional image block, optional analogy block (purple, rotated 1deg)

**Footer (sticky):**
- Left: Back button (secondary) — hidden on step 1
- Right: Next button (primary, gold glow)

---

### Screen 2 — Assignment Slide (final step only)

- Same sticky header
- "BOSS LEVEL: ASSIGNMENT [N]" badge at top
- Large uppercase mission title + short description
- Checklist panel (dark card, rounded-xl):
  - Each item: numbered circle, task text, toggle switch on right
  - Items must be checked in order — cannot skip
  - Completed items: strikethrough text, gold checkmark, gold toggle
- "REWARDS PENDING VERIFICATION" badge — shown until all items checked
- "CHAPTER COMPLETE" button (full-width, gold, large, trophy icon):
  - Disabled until all checklist items are checked
  - On click: triggers completion flow (see Screen 3)

---

### Screen 3 — Congratulations Screen (after "CHAPTER COMPLETE" is clicked)

This screen is shown before redirecting to home. It confirms the XP earned and updates the kid's progress.

**On "CHAPTER COMPLETE" click:**
1. Call `addXP(missionXP)` and `completeChapter(id)` in the Zustand progress store
2. Show the Congratulations Screen

**What the screen shows:**
- Full-screen layout — same header, no footer
- "MISSION COMPLETE!" headline (Anybody 900, gold, uppercase)
- XP earned — large gold number, prominent and centred (e.g. "＋150 XP")
- Total XP so far + current level and rank (read from Zustand progress store)
- Short motivational line (e.g. "You've levelled up your builder skills.")
- "BACK TO MISSIONS" primary button → redirects to `/`

**What it updates:**
- Zustand progress store: `currentXP`, `currentLevel`, `completedChapterIds`
- The progress bar on the home/chapter list page reads from this store
- Level is recalculated automatically based on XP thresholds (see Phase 3.4)

---

## PHASE 6 — Database Schema (Prisma)

```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  passwordHash  String
  xp            Int       @default(0)
  level         Int       @default(0)
  completions   MissionCompletion[]
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

model MissionCompletion {
  id          String   @id @default(cuid())
  userId      String
  missionId   String   // e.g. "0-1", "0-2"
  xpEarned    Int
  completedAt DateTime @default(now())
  user        User     @relation(fields: [userId], references: [id])

  @@unique([userId, missionId])
}
```

---

## QUICK REFERENCE — Commands You Use Every Day

```bash
# Navigation
pwd                             # Where am I?
ls                              # What's in this folder?
cd folder-name                  # Go into folder
cd ..                           # Go up one level

# Git
git status                      # What changed?
git add .                       # Stage all changes
git commit -m "type: message"   # Save snapshot
git push origin main            # Push to GitHub
git pull                        # Get latest from GitHub
git log --oneline               # See commit history
git checkout -b branch-name     # Create and switch to new branch
git checkout main               # Switch back to main
git merge branch-name           # Merge into current branch
git branch -d branch-name       # Delete branch after merging

# npm
npm install                     # Install all dependencies
npm run dev                     # Start development server (localhost:3000)
npm run build                   # Build for production
npm run lint                    # Check code quality
npm run type-check              # Check TypeScript types

# Database
npx prisma migrate dev          # Apply schema changes (development)
npx prisma generate             # Update Prisma client after schema change
npx prisma studio               # Open visual database browser

# Claude Code
claude                          # Launch (run inside /junior-builders/ folder)
/login                          # Authenticate
/help                           # See commands
/exit                           # Exit

# Tell Claude Code to load extra context when needed:
# "Before we start, read CLAUDE.examples.md"           ← for complex patterns
# "Before we start, read docs/design-system.md"        ← when building UI
# "Before we start, read docs/junior-builders-style-guide.md" ← when writing content
```

---

## THE WORKFLOW — Every Session

```
1. Open terminal → cd into /junior-builders/
2. Run: claude
3. Tell Claude Code what you're building today
4. Claude Code reads CLAUDE.md automatically
5. For UI work → tell it to also read docs/design-system.md
6. For content work → tell it to also read docs/junior-builders-style-guide.md
7. For complex patterns → tell it to also read CLAUDE.examples.md
8. Build → test in browser → fix → commit
9. git add . → git commit -m "type(scope): what you built"
10. Repeat
```

---

## DEPLOYMENT CHECKLIST (when ready to go live)

```
□ All environment variables added in Vercel
□ Database connected (Supabase) and migrations applied
□ npm run build passes locally with no errors
□ No console.log in production code
□ .env NOT committed to GitHub
□ No TypeScript errors (npm run type-check passes)
□ Mission reader tested end to end (all 3 screens)
□ XP and completion logic tested
□ Auth (login/signup) tested
□ Tested on mobile screen size
□ Custom domain configured (if applicable)
□ 404 page exists
```

---

*Project: Junior Builders*
*Stack: Next.js + TypeScript + Tailwind + Prisma + Supabase + Zod + TanStack Query + Vercel*
*AI Partner: Claude Code (build) + Claude.ai (planning + content)*
*Last updated: May 2026*
