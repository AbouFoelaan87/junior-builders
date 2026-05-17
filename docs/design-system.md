# Junior Builders — Design System
### Extracted from Stitch. Single source of truth for all UI decisions.

---

## 1. Fonts

Two fonts only. Both from Google Fonts.

```html
<link href="https://fonts.googleapis.com/css2?family=Anybody:ital,wght@0,100..900;1,100..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap" rel="stylesheet"/>
```

| Role | Font | Weight | Size | Line Height | Notes |
|------|------|--------|------|-------------|-------|
| Headline XL | Anybody | 900 | 48px | 1.1 | Letter spacing -0.02em. Desktop. |
| Headline XL mobile | Anybody | 900 | 36px | 1.1 | Mobile only. |
| Headline LG | Anybody | 800 | 32px | 1.2 | Section titles. |
| Headline MD | Anybody | 800 | 24px | 1.2 | Buttons, badges, slide counter. |
| Body LG | Plus Jakarta Sans | 500 | 18px | 1.6 | Main reading text. |
| Body MD | Plus Jakarta Sans | 400 | 16px | 1.5 | Secondary text, descriptions. |
| Label Bold | Anybody | 700 | 14px | 1.0 | Letter spacing 0.05em. Badges, chips. Uppercase. |

**Rules:**
- All headlines: uppercase, italic where impactful
- Headlines on dark backgrounds: use `drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]` for depth
- Never use Anybody below 14px
- Never use Plus Jakarta Sans for headings

---

## 2. Colours

### Backgrounds (darkest to lightest)
| Token | Hex | Use |
|-------|-----|-----|
| `background` | `#0c0a40` | Page background. Base layer. |
| `surface-container-lowest` | `#06043b` | Deepest inset elements. |
| `surface-container-low` | `#151448` | 3D button bottom border. Shadow baseline. |
| `surface-container` | `#19194c` | Main content cards. Footer bar. |
| `surface-container-high` | `#242457` | Header bar. |
| `surface-container-highest` | `#2f2f62` | Card borders. Dividers. |
| `surface-variant` | `#2f2f62` | Secondary buttons. Icon buttons. Badges. |
| `surface-bright` | `#333467` | Hover state for secondary buttons. |

### Primary — Gold
| Token | Hex | Use |
|-------|-----|-----|
| `primary` | `#ffedc3` | Primary button background. |
| `primary-container` | `#ffcc00` | Strong gold. Level badges. |
| `primary-fixed` | `#ffe08b` | Hover state for primary button. |
| `primary-fixed-dim` | `#f1c100` | Slide counter text. Key numbers. |
| `on-primary` | `#3d2f00` | Text on gold backgrounds. |
| `on-primary-fixed-variant` | `#584400` | Primary button 3D bottom border. |

### Secondary — Electric Cyan
| Token | Hex | Use |
|-------|-----|-----|
| `secondary` | `#bdf4ff` | Progress bar start (gradient). Accents. |
| `secondary-container` | `#00e3fd` | Bright cyan. Unlocked badge. |
| `secondary-fixed-dim` | `#00daf3` | Image block overlay border. |

### Tertiary — Purple
| Token | Hex | Use |
|-------|-----|-----|
| `tertiary-container` | `#eac5ff` | Level/concept badge background. |
| `tertiary-fixed` | `#f3daff` | Analogy block background. |
| `on-tertiary-container` | `#8a00d5` | Level badge text and border. |
| `on-tertiary-fixed-variant` | `#6e00ab` | Analogy block border. Analogy block 3D shadow. |

### Text
| Token | Hex | Use |
|-------|-----|-----|
| `on-surface` | `#e2dfff` | Primary text on dark backgrounds. |
| `on-surface-variant` | `#d2c5ab` | Secondary/body text. |
| `on-background` | `#e2dfff` | General page text. |

### Borders
| Token | Hex | Use |
|-------|-----|-----|
| `outline` | `#9a9078` | Subtle borders. |
| `outline-variant` | `#4e4632` | Card borders. Input borders. |

---

## 3. Spacing & Layout

| Token | Value | Use |
|-------|-------|-----|
| Base unit | 8px | All spacing is multiples of this. |
| Gutter | 16px | Between components. |
| Mobile margin | 20px | Page edge padding on mobile. |
| Desktop margin | 40px | Page edge padding on desktop. |
| Container max | 1200px | Max page width. |
| Card padding mobile | 32px (p-8) | Inside content cards. |
| Card padding desktop | 48px (p-12) | Inside content cards. |

---

## 4. Border Radius

| Token | Value | Use |
|-------|-------|-----|
| DEFAULT | 16px (1rem) | Standard cards, inputs. |
| lg | 32px (2rem) | Large featured cards. |
| xl | 48px (3rem) | Hero sections. |
| full | 9999px | Pill badges. Icon buttons. Progress bars. |

---

## 5. Elevation & Depth

The 3D "pressable" effect is the defining interaction pattern. It is created with a solid bottom border — not a box-shadow — so it looks like a physical block.

### The 3D Rule
Every interactive element (button, card, badge) has:
- A solid bottom border `border-b-[N]px` in a darker shade of the element's colour
- On `:active` — border disappears (`active:border-b-0`) and element moves down (`active:translate-y-2`)
- Transition: `transition-all duration-100`

### Depth values by component

| Component | Bottom border | Border colour |
|-----------|--------------|---------------|
| Primary button | 8px | `#584400` (on-primary-fixed-variant) |
| Secondary button | 8px | `#151448` (surface-container-low) |
| Icon button / badge | 4px | `#151448` (surface-container-low) |
| Content card | 8px box-shadow | `shadow-[0_8px_0_0_#151448]` |
| Analogy block | 6px box-shadow | `shadow-[0_6px_0_0_#6e00ab]` |
| Header bar | 4px box-shadow | `shadow-[0_4px_0_0_rgba(0,0,0,0.3)]` |

### Glow shadows (used for active/powered elements)
| Element | Shadow |
|---------|--------|
| Primary (Next) button | `shadow-[0_4px_20px_rgba(255,204,0,0.4)]` |
| Progress bar fill | `shadow-[0_0_10px_rgba(255,237,195,0.8)]` |
| Footer bar (upward glow) | `shadow-[0_-8px_20px_rgba(0,0,0,0.6)]` |

---

## 6. Components

### Primary Button (e.g. "Next →")
```
Background:     #ffedc3  (primary)
Hover:          #ffe08b  (primary-fixed)
Text colour:    #3d2f00  (on-primary)
Font:           Anybody 800 20px uppercase
Border radius:  16px (rounded-xl)
Padding:        16px top/bottom, 32px left/right
3D border:      border-b-8, colour #584400
Active:         border-b-0 + translateY(8px)
Glow shadow:    0 4px 20px rgba(255,204,0,0.4)
```

### Secondary Button (e.g. "← Back")
```
Background:     #2f2f62  (surface-variant)
Hover:          #333467  (surface-bright)
Text colour:    #e2dfff  (on-surface)
Font:           Anybody 800 20px
Border radius:  16px (rounded-xl)
Padding:        16px top/bottom, 32px left/right
3D border:      border-b-8, colour #151448
Active:         border-b-0 + translateY(8px)
```

### Icon Button / Round Button (e.g. close ×)
```
Background:     #2f2f62  (surface-variant)
Shape:          Circle (rounded-full)
Padding:        12px (p-3)
3D border:      border-b-4, colour #151448
Hover:          scale(1.05)
Active:         scale(0.95)
```

### Content Card (main slide container)
```
Background:     #19194c  (surface-container)
Border:         4px solid #2f2f62  (surface-container-highest)
Border radius:  24px (rounded-xl in context = 1.5rem)
Shadow:         0 8px 0 0 #151448
Padding:        32px mobile / 48px desktop
Max width:      768px (max-w-3xl)
Inner glow:     radial-gradient overlay from primary/5 at centre
```

### Analogy Block
```
Background:     #f3daff  (tertiary-fixed)
Border:         4px solid #6e00ab  (on-tertiary-fixed-variant)
Border radius:  16px (rounded-xl)
Shadow:         0 6px 0 0 #6e00ab  (purple 3D effect)
Transform:      rotate(1deg) default, rotate(0) on hover
Transition:     duration-300
Icon circle:    bg #0c0a40, border 4px #fae9ff (tertiary), rounded-full, p-4
Title font:     Anybody 800 24px, colour #2f004c (on-tertiary-fixed)
Body font:      Plus Jakarta Sans 400 16px, colour #2f004c at 80% opacity
```

### Progress Bar
```
Container:      h-2, background #2f2f62, overflow hidden, full width
Fill:           gradient left→right from #bdf4ff to #ffedc3
Glow:           shadow-[0_0_10px_rgba(255,237,195,0.8)]
Shape:          No border radius (straight full-width bar at top of header)
```

### Concept / Level Badge (e.g. "LEVEL 3 CONCEPT")
```
Background:     #eac5ff  (tertiary-container)
Text colour:    #8a00d5  (on-tertiary-container)
Border:         2px solid #8a00d5
Border radius:  full (pill)
Font:           Anybody 700 14px uppercase, letter-spacing 0.05em
Padding:        8px top/bottom, 16px left/right
Shadow:         0 4px 0 0 #6e00ab
```

### Slide Counter Badge (e.g. "3 / 10")
```
Background:     #2f2f62  (surface-variant)
Text colour:    #f1c100  (primary-fixed-dim)
Border:         2px solid #4e4632  (outline-variant)
Border radius:  full (pill)
Font:           Anybody 800 24px
Padding:        12px top/bottom, 24px left/right
Shadow:         0 4px 0 0 #151448
```

### Header Bar
```
Background:     #242457  (surface-container-high)
Border bottom:  4px solid #2f2f62
Shadow:         0 4px 0 0 rgba(0,0,0,0.3)
Height:         80px
Position:       sticky top-0
Contains:       progress bar at very top (h-2), then content below
```

### Footer Bar
```
Background:     #19194c  (surface-container)
Border top:     4px solid #2f2f62
Shadow:         0 -8px 20px rgba(0,0,0,0.6)  (upward glow)
Position:       sticky bottom-0
Padding:        24px mobile / 32px desktop
Contains:       two full-width buttons side by side, max-width 768px centred
```

### Image Block
```
Background:     #2f2f62  (surface-variant)
Border:         2px solid #4e4632  (outline-variant)
Border radius:  8px (rounded-lg)
Inner shadow:   inset 0 4px 10px rgba(0,0,0,0.5)
Overlay border: 4px border-secondary/30 on top of image
Hover:          image scales to 105% over 500ms
Height:         256px (h-64)
```

---

## 7. Icons

Material Symbols Outlined. Variable font — weight can be set inline.

```html
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
```

Usage:
```html
<!-- Filled icon -->
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">close</span>

<!-- Bold icon -->
<span class="material-symbols-outlined" style="font-variation-settings: 'wght' 700;">arrow_forward_ios</span>
```

---

## 8. Tailwind Config

Paste this into `tailwind.config.js` to use all tokens as Tailwind classes:

```js
theme: {
  extend: {
    colors: {
      "surface-variant": "#2f2f62",
      "surface-container-highest": "#2f2f62",
      "surface-bright": "#333467",
      "surface-container-lowest": "#06043b",
      "surface-container-low": "#151448",
      "surface-container": "#19194c",
      "surface-container-high": "#242457",
      "primary-fixed-dim": "#f1c100",
      "on-background": "#e2dfff",
      "primary-fixed": "#ffe08b",
      "on-primary-fixed": "#241a00",
      "on-primary-fixed-variant": "#584400",
      "on-surface": "#e2dfff",
      "on-surface-variant": "#d2c5ab",
      "on-tertiary-container": "#8a00d5",
      "surface-container": "#19194c",
      "secondary-container": "#00e3fd",
      "on-primary-container": "#6f5700",
      "primary": "#ffedc3",
      "primary-container": "#ffcc00",
      "surface": "#0c0a40",
      "on-primary": "#3d2f00",
      "tertiary-container": "#eac5ff",
      "tertiary-fixed": "#f3daff",
      "on-tertiary-fixed-variant": "#6e00ab",
      "outline-variant": "#4e4632",
      "on-tertiary-fixed": "#2f004c",
      "background": "#0c0a40",
      "secondary": "#bdf4ff",
    },
    borderRadius: {
      "DEFAULT": "1rem",
      "lg": "2rem",
      "xl": "3rem",
      "full": "9999px"
    },
    fontFamily: {
      "headline": ["Anybody", "sans-serif"],
      "body": ["Plus Jakarta Sans", "sans-serif"],
    },
    fontSize: {
      "headline-xl": ["48px", { lineHeight: "1.1", fontWeight: "900", letterSpacing: "-0.02em" }],
      "headline-xl-mobile": ["36px", { lineHeight: "1.1", fontWeight: "900" }],
      "headline-lg": ["32px", { lineHeight: "1.2", fontWeight: "800" }],
      "headline-md": ["24px", { lineHeight: "1.2", fontWeight: "800" }],
      "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "500" }],
      "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
      "label-bold": ["14px", { lineHeight: "1.0", letterSpacing: "0.05em", fontWeight: "700" }],
    },
    spacing: {
      "unit": "8px",
      "gutter": "16px",
      "margin-mobile": "20px",
      "margin-desktop": "40px",
      "container-max": "1200px",
    }
  }
}
```
