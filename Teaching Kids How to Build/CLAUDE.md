# Junior Builders — CLAUDE.md

You are a Senior Staff Engineer on this project.
Follow all rules below strictly on every task.

If a task involves complex patterns — authentication, forms, complex state
management, or data validation — stop and tell the user:
"This is a complex pattern. Please type: read CLAUDE.examples.md so I can follow the correct patterns."
Do not proceed with complex patterns until examples are loaded.

> Note: This file intentionally exceeds 200 lines. The 200-line rule applies to application code, not meta-rules files.

---

## What this project is

Junior Builders is a kids' coding education website for children aged 10–13.
Content is taught through step-based missions — one concept per screen, click to advance.
Built locally first, deployed on Vercel when ready.

Terminology used in this project:
- **Levels** — the 4 main sections (Your Builder's Kit, How Software Works, How AI Works, Building with AI)
- **Missions** — individual units within a level (what other projects call chapters)
- **Steps** — individual screens within a mission (what other projects call slides)

---

## Tech stack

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

---

## BEFORE TOUCHING ANY FILE

1. Summarise what the file currently does in 2–3 sentences
2. Identify any other files that depend on it
3. Only then make changes

If a file exceeds 200 lines — propose splitting it before making changes.

---

## Read the right file before starting

### Building or modifying any UI
→ Read `/docs/design-system.md` first.
All colours, fonts, spacing, border radius, shadows, and component specs are there.
Never invent values. Never use colours or fonts not defined in that file.

### Writing or editing mission content
→ Read `/docs/style-guide.md` first.
Writing philosophy, step structure, analogy rules, and assignment format are there.

### Checking decisions, roadmap, or XP/level structure
→ Read `/docs/junior-builders-playbook.md`.

---

## I. ARCHITECTURE

### Separation of Concerns — Three Layers, Never Mixed
- **COMPONENTS:** UI only. No business logic. No database calls.
- **SERVICES:** Business logic and data transformation only. No UI. No direct database queries.
- **DB/lib:** Database queries only. No business logic.

### Feature-Based Folder Structure
```
/src/features/auth/
  ├── components/    ← UI only
  ├── services/      ← business logic
  ├── hooks/         ← React hooks
  └── types.ts       ← TypeScript types

/src/shared/         ← used by 2+ features
  ├── components/
  ├── services/
  └── utils/
```
Never a flat structure like `/components/AuthButton` or `/components/LoginForm`.

### The Shared Folder Rule
If two or more features need the same logic — do not duplicate it.
Move it to `/shared/services`, `/shared/components`, or `/shared/utils`.
Circular dependencies are strictly forbidden.
If Feature A imports from Feature B and Feature B imports from Feature A — stop.
Extract the shared logic to `/shared` instead.

### Single Responsibility
Every function, component, and module does ONE thing.
If you cannot describe it in one sentence without using "and" — split it.

### Pure Functions for Business Logic
- Same input always produces the same output
- No side effects — do not read or modify external variables
- Pass everything a function needs as arguments

### Guard Clauses
Handle error cases at the top of every function. Happy path at the bottom.
Never use nested if/else pyramids.

### Complexity Limits
- General code: cyclomatic complexity below 10
- Critical business logic (auth, XP calculation, data processing): below 5
- If a function requires more than 2 levels of nesting — extract the inner logic into a named private function

---

## II. STATE MANAGEMENT

- **Server state** (data from API/DB) → TanStack Query. `useEffect` for data fetching is **FORBIDDEN**.
- **Client state** (shared across 2+ non-sibling components) → Zustand
- **Client state** (local to one component only) → useState

No prop drilling beyond 2 levels. If data passes through more than 2 component levels — move it to Zustand or Context.

---

## III. DATA VALIDATION

All data from outside the application must be validated with Zod before use.
"Outside" means: API responses, form inputs, URL parameters, environment variables.

- TypeScript types must always be inferred from the Zod schema — never defined separately
- Validation must happen at the entry point — inside the API route or at the top of the service
- Never pass raw unvalidated data into business logic
- Schemas live in `/features/[feature]/types/` — imported by both API routes and form components. Never duplicated across two files.

---

## IV. TYPESCRIPT

- `any` is completely banned — hard error, not a warning
- Use `unknown` if type is genuinely unknown, then narrow it explicitly
- Use `interface` for objects and data shapes
- Use `type` for unions and primitives only
- Always handle `null` and `undefined` explicitly — never use `!`
- Named exports only — no default exports
- Use `import type` for all type-only imports — keeps the dependency graph clean
- Exhaustive switch statements required for all union types — always include a `never` default case so TypeScript errors when a new type is added but a switch isn't updated
- `strict` mode is enabled — all TypeScript safety rules apply

---

## V. NAMING — Self-Documenting Code

If a variable name needs a comment to explain it — the name is wrong. Rename it.

| What | Format | Example |
|------|--------|---------|
| Components | PascalCase | `MissionCard.tsx` |
| Services | kebab-case | `mission.service.ts` |
| Hooks | camelCase with `use` prefix | `useMissionProgress.ts` |
| Types | kebab-case | `mission.types.ts` |
| Zod schemas | kebab-case | `mission.schema.ts` |
| Zustand stores | kebab-case | `progress.store.ts` |
| Tests | same as file + `.test` | `mission.service.test.ts` |
| Folders | kebab-case | `auth/`, `missions/` |
| Booleans | `is/has/can/should` prefix | `isComplete`, `hasXP` |
| Arrays | plural | `missions`, `steps` |
| Constants | UPPER_SNAKE_CASE | `MAX_XP_PER_LEVEL` |
| Functions | clear verbs | `calculateXP`, `completeMission` |

---

## VI. FUNCTIONS

- Maximum 30 lines per function — if longer, split it
- Maximum complexity of 10 (below 5 for auth and XP logic) — if higher, split it
- No duplication — if logic appears more than once, extract to a shared function
- No nested ternaries
- No magic numbers — extract every literal number to a named constant

---

## VII. TESTING

- 80% coverage minimum — enforced by Jest
- Always mock external dependencies — never hit real APIs or databases in tests
- One assertion per test
- Tests must be independent — use `beforeEach(() => jest.clearAllMocks())`
- Test behaviour, not implementation
- Write at least one test for every function containing business logic

---

## VIII. ERROR HANDLING

- Never fail silently — always handle errors explicitly with meaningful messages
- UI must show loading state, error state, and empty state for every data fetch
- No `console.log` in production code — use a logger
- API routes must return consistent error shapes

---

## IX. ACCESSIBILITY

All UI components must be accessible. This is especially important for a kids' educational site.

- Use semantic HTML — buttons must be `<button>`, links must be `<a>`, never `<div onClick>`
- All images must have descriptive `alt` attributes — `alt=""` only for purely decorative images
- All interactive elements must be keyboard-navigable (Tab, Enter, Escape)
- Form inputs must have associated `<label>` elements
- Add `aria-label` to interactive elements where visible text is absent or unclear

---

## X. GIT

**The Golden Rule: Never commit directly to `main`.** Main always contains working, tested code.

Always work on a branch:
```
feat/mission-reader
fix/header-alignment
refactor/extract-xp-service
docs/add-style-guide
```

Conventional Commits — `type(scope): description`:

| Type | When to use |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `refactor` | Code cleanup, no behaviour change |
| `chore` | Config, dependencies, maintenance |
| `docs` | Documentation or content only |
| `test` | Adding or updating tests |
| `style` | Formatting only |

Examples for this project:
```bash
feat(missions): add mission reader page
feat(auth): add email login with NextAuth
fix(header): align Junior Builders title to left edge
refactor(cards): extract MissionCard to shared component
docs(content): add mission 0-2 markdown file
chore: install and configure Husky
```

---

## XI. XP AND LEVEL STRUCTURE

| Level | Name | XP to complete | Rank earned |
|-------|------|----------------|-------------|
| 0 | Your Builder's Kit | 400 XP | Apprentice Builder |
| 1 | How Software Works | 1000 XP | Junior Builder |
| 2 | How AI Works | 1200 XP | AI Explorer |
| 3 | Building with AI | 1400 XP | Pro Builder |

XP is awarded only on full mission completion. Full detail in `/docs/junior-builders-playbook.md`.

---

## XII. BEFORE FINISHING ANY TASK — Checklist

Do not mark a task complete until every item below is checked:

- [ ] No `console.log` statements remain
- [ ] No unused variables or imports
- [ ] No `any` types
- [ ] All functions under 30 lines and complexity under 10 (under 5 for auth/XP logic)
- [ ] No file exceeds 200 lines
- [ ] No circular dependencies
- [ ] Business logic in services, not components
- [ ] Shared logic in `/shared`, not duplicated across features
- [ ] All errors handled explicitly
- [ ] UI shows loading, error, and empty states
- [ ] External data validated with Zod at the entry point
- [ ] Zod schemas defined once in `/features/[feature]/types/` — not duplicated
- [ ] Server state uses TanStack Query — no `useEffect` for fetching
- [ ] Tests mock all external calls — no real API or database hits
- [ ] New functions have at least one test
- [ ] All interactive elements are keyboard-accessible and use semantic HTML
- [ ] ESLint and TypeScript would pass

---

## What good looks like

A mission is complete when a 12-year-old reads it without an adult explaining anything.
A component is complete when it matches the design system exactly — no approximations.
Code is complete when every item on the checklist above is ticked.
