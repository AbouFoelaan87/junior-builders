# STYLE GUIDE — Junior Builders
### The rules we follow every time we write a chapter.

---

## 1. What This Book Is

A kids' adaptation of *The Builder's Bible* by Shravan Tickoo (licensed under CC BY-SA 4.0). The original book's name is referenced here for attribution only — we do not use that name anywhere else in this project.

**Target reader:** Children aged 10–13 with no coding experience.
**Goal:** Make every concept so clear and relatable that a kid finishes each chapter feeling capable, not confused.
**Tone:** Direct. Encouraging. Never condescending. We speak to the reader as a builder-in-training, not as a student being taught.

**Two words we never use:** *simply* and *obviously*. If something were obvious, we wouldn't need to explain it.

---

## 2. The Writing Philosophy

### Concept-first. Never literal translation.

When adapting a chapter from the original book, **do not translate sentence by sentence**. That produces incoherence — references appear without context, concepts land without setup.

Instead:
1. Read the full section from the original
2. Ask: *what is this section trying to make the reader feel or understand?*
3. Throw away the original text
4. Write something fresh that achieves that same goal — built from scratch for a 12-year-old

**Wrong approach:** Take the original sentence, swap hard words for easy ones.
**Right approach:** Understand the purpose of the section, then write it new.

### Always explain before you analogise.

Every command, tool, or concept must be explained in plain language **before** the analogy block appears. The analogy reinforces understanding — it does not replace explanation.

- ✅ "This creates a brand new folder on your computer. Check it's there: `ls`" → *then* the Minecraft block analogy
- ❌ Jump straight to the analogy without saying what the command actually does

### Never introduce a term without defining it first.

If we're going to mention "the terminal", "the prompt", "a directory", "a path" — we explain what it is the moment we first use it. We never assume prior knowledge of any tool, concept, or word.

---

## 3. Chapter Structure

Every chapter follows this format:

```
Chapter Header
  └── Title
  └── Estimated reading time · Slide count · Skills learned

Slides (numbered, ~8–12 per chapter)
  └── Each slide = one concept, one action, or one analogy
  └── No slide tries to do more than one thing

Final Slide = Assignment (always)
```

### Chapter header format:
```markdown
# Junior Builders — Kids Edition
## Chapter X.X — [Title]

**Chapter length:** ~XX minutes · **Slides:** XX · **[Skills / Commands / Tools] learned:** X
```

### Slide header format:
```markdown
---
## 📍 Slide X of Y — [Slide title]
---
```

The slide title should describe what the kid is about to learn or do — not what the author is about to explain.

- ✅ "Where am I? — Your first command"
- ❌ "Introduction to the pwd command"

---

## 4. The Analogy System

### Analogies are chosen per concept — not assigned in advance.

Every technical concept in this book gets an analogy. But the right analogy depends entirely on what the concept is. We do not assign worlds to topics in advance. We ask: *what everyday thing does a kid already understand that works like this?*

Some examples of how this plays out naturally:

- File system navigation → a house (rooms, doors, addresses) — used in Chapter 0.1
- API requests → a waiter taking your order to the kitchen — natural for later chapters
- The backend → a restaurant kitchen the customer never sees
- A database → a library where everything is stored and labelled
- A command → pressing a button on a games controller
- A bug → a foul in football — you broke a rule, the referee (the computer) stops you

The analogy that makes the concept *click* is the right one. The job is to find it — not to force-fit a pre-assigned world.

### The only hard rule on analogies:

**Use everyday, universal references.** No specific YouTube channels. No regional apps. No influencer names. The book must work for any kid, anywhere in the world.

Things universally understood by kids aged 10–13: football, restaurants, video games (Minecraft, Fortnite, FIFA), YouTube, ordering food, going to school, playing in a team.

Things too specific or regional: particular YouTubers, local delivery apps, messaging apps not all kids use.

### Analogy blocks always come after the explanation — never before.

**Analogy block format:**
```markdown
> [EMOJI] **ANALOGY — [Concept being illustrated]**
>
> [2–4 sentences max. Concrete. Specific. Never vague.]
```

**Never use internal-sounding labels.** Analogy titles must read as if written for the reader.

- ✅ `⚽ **ANALOGY — What Players See vs What Builders See**`
- ❌ `🏠 **House analogy for file system**`

---

## 5. Established Vocabulary to Stay Consistent

Some analogies are introduced early and then used throughout the book without re-explaining. Once a concept has been introduced with its analogy, use the same language consistently.

**File system vocabulary (introduced Chapter 0.1):**

| Technical term | Equivalent introduced |
|---------------|----------------------|
| File system | The house |
| Folder / Directory | A room |
| File | An object inside a room |
| Path (`/Users/name/Desktop`) | An address — directions from the front door to your room |
| Navigating | Walking through doors |
| Home directory | Your home base |

As new concepts get their analogies in later chapters, add them to this table so the language stays consistent across the whole book.

---

## 6. Command and Code Blocks

All commands the reader should type are shown in a code block:
```bash
pwd
```

Output the reader will see is shown in a plain block:
```
/Users/yourname
```

**Never use real personal names in examples.** Use `yourname` as the placeholder — not a specific name that would break immersion for any reader.

---

## 7. Image Placeholders

When a visual would significantly aid understanding, mark the placeholder clearly:

```markdown
> 📸 **[IMAGE: description of exactly what the screenshot or illustration should show]**
```

Every placeholder description must be specific enough that a designer or developer knows exactly what to create without asking.

- ✅ `[IMAGE: Screenshot of a real terminal window — dark background, white text, blinking cursor, a prompt showing yourname@computer ~ %]`
- ❌ `[IMAGE: terminal screenshot]`

---

## 8. Assignment Slide — Rules

The assignment is always the final slide. It follows this format:

- Numbered steps (Step 1, Step 2…) — never a bullet list
- Every step has a short comment in brackets explaining what it does
- Folder and file names must be **kid-friendly** — not curriculum-sounding
- The echo/message the kid writes must feel fun and personal — like something a kid would actually want to write
- The assignment always ends with a clear win condition: *"If X happens, you did it."*

**Examples of kid-friendly vs curriculum-sounding names:**

| ❌ Curriculum-sounding | ✅ Kid-friendly |
|----------------------|----------------|
| `builders-bible-exercises` | `my-first-build` |
| `started.txt` | `log.txt` |
| `"I started the course on $(date)"` | `"Day 1. The builder has entered the game."` |

---

## 9. What We Never Do

A checklist of mistakes already caught and fixed — never repeat these:

- ❌ Sentence-by-sentence translation from the original book
- ❌ Introducing a term (e.g. "the black screen") before explaining what it is
- ❌ Using niche YouTube channels, regional apps, or influencer names
- ❌ Giving the analogy before explaining what actually happened
- ❌ Saying what a command *is called* without saying what it *does*
- ❌ Internal-sounding column headers or section labels in published content
- ❌ Copying adult-oriented naming directly into kids' assignments
- ❌ Making one slide do too many things
- ❌ Using the words *simply* or *obviously*

---

## 10. The Summary Table (Slide 9 pattern)

Every chapter ends with a summary table before the assignment. Format:

```markdown
| Command / Tool | What it does | Think of it as |
|----------------|-------------|----------------|
```

- "What it does" = a full sentence, not a fragment
- "Think of it as" = the strongest single analogy — gaming preferred for this age group
- Table headers must read naturally to a reader, not as author labels

---

## 11. Expanding the Book

When we move beyond the MVP (Part 0), this guide applies to every new chapter. Before writing any new chapter:

1. Re-read this style guide
2. Read the original chapter from the source PDF
3. Identify the purpose of each section (not what it says — what it's trying to do)
4. Check which analogy worlds apply
5. Write fresh — concept-first, slide-by-slide

The book scales by repeating this process. The style guide is the consistency engine.
