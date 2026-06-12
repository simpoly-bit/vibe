---
id: fitmate
name: FitMate
country: KR
category: consumer-tech
homepage: ""
primary_color: "#1db954"
logo:
  type: wordmark
  text: "FitMate"
verified: "2026-06-12"
omd: "0.1"
runtime_deps:
  icons: lucide-react
  fonts: [Pretendard]
tokens:
  source: prose-derived
  extracted: "2026-06-09"
  colors:
    primary: "#1ed760"
    brand: "#1ed760"
    brand-border: "#1db954"
    canvas: "#121212"
    foreground: "#ffffff"
    muted: "#b3b3b3"
    on-primary: "#000000"
    surface: "#181818"
    surface-mid: "#1f1f1f"
    surface-card: "#252525"
    hairline: "#4d4d4d"
    border-light: "#7c7c7c"
    error: "#f3727f"
    warning: "#ffa42b"
    info: "#539df5"
  typography:
    family: { sans: "Pretendard", mono: "Pretendard" }
    section-title:   { size: 24, weight: 700, use: "Bold section titles (Pretendard)" }
    feature-heading: { size: 18, weight: 600, lineHeight: 1.30, use: "Semibold section heads" }
    body-bold:       { size: 16, weight: 700, use: "Emphasized text" }
    body:            { size: 16, weight: 400, use: "Standard body" }
    button:          { size: 14, weight: 700, tracking: 1.4, use: "Action button label (wide tracking, sentence-case)" }
    nav:             { size: 14, weight: 400, use: "Navigation links" }
    small:           { size: 12, weight: 400, use: "Tags, counts, fine print" }
    badge:           { size: 10.5, weight: 600, lineHeight: 1.33, use: "Badge text, capitalize" }
    micro:           { size: 10, weight: 400, use: "Smallest text" }
  spacing: { xs: 4, sm: 8, md: 12, base: 16, lg: 24, xl: 32, xxl: 48 }
  rounded: { sm: 4, md: 8, lg: 16, full: 9999 }
  shadow:
    heavy: "rgba(0,0,0,0.5) 0px 8px 24px"
    medium: "rgba(0,0,0,0.3) 0px 8px 8px"
    inset-border: "rgb(18,18,18) 0px 1px 0px, rgb(124,124,124) 0px 0px 0px 1px inset"
  components_harvested: true
  components:
    button-primary: { type: button, bg: "#1ed760", fg: "#000000", radius: "9999px", padding: "12px 32px", font: "14px / 700", hover: "scale(1.04) + brightness", use: "Primary brand CTA (오늘 칸 열기, 목표 시작하기)" }
    button-dark-pill: { type: button, bg: "#1f1f1f", fg: "#ffffff", radius: "9999px", padding: "8px 16px", font: "14px / 700", use: "Navigation pills, secondary actions on dark" }
    button-light-pill: { type: button, bg: "#ffffff", fg: "#121212", radius: "500px", padding: "16px 48px", font: "16px / 700", use: "Light-mode CTAs (랜딩/소개 페이지)" }
    button-outline: { type: button, bg: "transparent", fg: "#ffffff", border: "1px solid #7c7c7c", radius: "9999px", padding: "4px 16px 4px 36px", font: "14px / 700", use: "Secondary actions (습관 추가 등)" }
    button-play: { type: button, bg: "#1f1f1f", fg: "#ffffff", radius: "50%", padding: "12px", font: "14px / 700", hover: "scale(1.06)", use: "Circular icon control (기록 추가 등)" }
    input-search: { type: input, bg: "#1f1f1f", fg: "#ffffff", border: "1px solid transparent", radius: "500px", padding: "12px 16px 12px 48px", font: "14px / 400", focus: "1px solid #000000", use: "Top-bar pill search; placeholder #b3b3b3" }
    input: { type: input, bg: "#1f1f1f", fg: "#ffffff", border: "1px solid #7c7c7c", radius: "4px", padding: "8px 12px", font: "14px / 400", focus: "1px solid #1ed760", use: "기록 입력, 목표 설정 폼" }
    card: { type: card, bg: "#181818", fg: "#ffffff", radius: "8px", padding: "16px", hover: "bg #1f1f1f + scale(1.02)", use: "진척/추천 그리드 카드" }
    card-elevated: { type: card, bg: "#181818", fg: "#ffffff", radius: "8px", padding: "16px", shadow: "rgba(0,0,0,0.3) 0px 8px 8px", use: "요약 카드, sticky/floating surfaces" }
    badge-nowplaying: { type: badge, bg: "transparent", fg: "#1ed760", radius: "2px", font: "11px / 700", use: "진행 중 상태 인디케이터 (오늘 기록 등)" }
    badge-genre: { type: badge, bg: "#3a3a3a", fg: "#ffffff", radius: "4px", padding: "2px 8px", font: "11px / 700", use: "목표·습관 태그" }
---

## 1. Visual Theme & Atmosphere

FitMate's interface is a calm, focused dashboard that sits in a near-black canvas (`#121212`, `#181818`, `#1f1f1f`) so that the data — progress trends, the goal line, peer position, and a single plain-spoken diagnosis — becomes the only thing that glows. The design philosophy is "data-first darkness": the chrome recedes into shadow so the one line a user actually needs to see ("잘 가는 중") reads instantly, without the information overload that makes clinical fitness apps exhausting. Every surface is a shade of charcoal, creating a quiet, uncluttered field where the only true color comes from FitMate Green (`#1ed760`) — the on-track "go" signal — and the chart data itself.

The typography uses Pretendard, a geometric-humanist sans with first-class Korean coverage (replacing the reference's proprietary, Korean-incapable font while preserving its compact, functional character). The type system is compact and functional: 700 (bold) for emphasis and navigation, 600 (semibold) for secondary emphasis, and 400 (regular) for body. The reference's wide letter-spacing (1.4px–2px) on action labels is retained as a systematic, label-like quality; the legacy uppercase convention is a Latin-only artifact and does not apply to FitMate's Korean 존댓말 copy, which stays sentence-case and invitational.

What distinguishes FitMate visually is its pill-and-circle geometry. Primary buttons use 500px–9999px radius (full pill), circular icon controls use 50% radius, and search inputs are 500px pills. Combined with heavy shadows (`rgba(0,0,0,0.5) 0px 8px 24px`) on elevated elements and a unique inset border-shadow combo (`rgb(18,18,18) 0px 1px 0px, rgb(124,124,124) 0px 0px 0px 1px inset`), the result is an interface that feels tactile, rounded, and quietly reassuring — a companion's calm, not a coach's clamor.

**Key Characteristics:**
- Near-black focused dark theme (`#121212`–`#1f1f1f`) — chrome disappears behind the data
- FitMate Green (`#1ed760`) as singular brand accent — never decorative, always the functional "on-track" signal
- Pretendard font family with full Korean coverage, compact and functional
- Pill buttons (500px–9999px) and circular controls (50%) — rounded, touch-optimized
- Wide letter-spacing (1.4px–2px) on action labels for a systematic feel (no uppercase shouting)
- Heavy shadows on elevated elements (`rgba(0,0,0,0.5) 0px 8px 24px`)
- Semantic colors: negative red (`#f3727f`), warning orange (`#ffa42b`), announcement blue (`#539df5`)
- Chart and progress data as the primary color source — the chrome is achromatic by design

## 2. Color Palette & Roles

### Primary Brand
- **FitMate Green** (`#1ed760`): Primary brand accent — the on-track "go" signal. Affirmative states, active states, primary CTAs
- **Near Black** (`#121212`): Deepest background surface
- **Dark Surface** (`#181818`): Cards, containers, elevated surfaces
- **Mid Dark** (`#1f1f1f`): Button backgrounds, interactive surfaces

### Text
- **White** (`#ffffff`): `--text-base`, primary text
- **Silver** (`#b3b3b3`): Secondary text, muted labels, inactive nav
- **Near White** (`#cbcbcb`): Slightly brighter secondary text
- **Light** (`#fdfdfd`): Near-pure white for maximum emphasis

### Semantic
- **Negative Red** (`#f3727f`): `--text-negative`, error states
- **Warning Orange** (`#ffa42b`): `--text-warning`, warning states
- **Announcement Blue** (`#539df5`): `--text-announcement`, info states

### Surface & Border
- **Dark Card** (`#252525`): Elevated card surface
- **Mid Card** (`#272727`): Alternate card surface
- **Border Gray** (`#4d4d4d`): Button borders on dark
- **Light Border** (`#7c7c7c`): Outlined button borders, muted links
- **Separator** (`#b3b3b3`): Divider lines
- **Light Surface** (`#eeeeee`): Light-mode buttons (rare)
- **FitMate Green Border** (`#1db954`): Green accent border variant

### Shadows
- **Heavy** (`rgba(0,0,0,0.5) 0px 8px 24px`): Dialogs, menus, elevated panels
- **Medium** (`rgba(0,0,0,0.3) 0px 8px 8px`): Cards, dropdowns
- **Inset Border** (`rgb(18,18,18) 0px 1px 0px, rgb(124,124,124) 0px 0px 0px 1px inset`): Input border-shadow combo

## 3. Typography Rules

### Font Families
- **Title / UI / Body**: `Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, "Helvetica Neue", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`
- License: Pretendard Variable is OFL (open, free for web). Hosts the full Korean glyph set plus an Inter-class Latin, matching the reference's geometric-humanist character while covering the Korean copy that ships on every FitMate screen.
- **Font substitution note:** reference `SpotifyMixUI` / `SpotifyMixUITitle` (CircularSp family — proprietary, no Korean) → replaced with **Pretendard** for web availability + Korean coverage. The type *scale, weight, line-height, and letter-spacing below are kept byte-for-byte* from the reference; only the family changed.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Section Title | Pretendard | 24px (1.50rem) | 700 | normal | normal | Bold title weight |
| Feature Heading | Pretendard | 18px (1.13rem) | 600 | 1.30 (tight) | normal | Semibold section heads |
| Body Bold | Pretendard | 16px (1.00rem) | 700 | normal | normal | Emphasized text |
| Body | Pretendard | 16px (1.00rem) | 400 | normal | normal | Standard body |
| Action Label | Pretendard | 14px (0.88rem) | 600–700 | 1.00 (tight) | 1.4px–2px | Wide tracking, sentence-case (no uppercase for Korean) |
| Button | Pretendard | 14px (0.88rem) | 700 | normal | 0.14px | Standard button |
| Nav Link Bold | Pretendard | 14px (0.88rem) | 700 | normal | normal | Navigation |
| Nav Link | Pretendard | 14px (0.88rem) | 400 | normal | normal | Inactive nav |
| Caption Bold | Pretendard | 14px (0.88rem) | 700 | 1.50–1.54 | normal | Bold metadata |
| Caption | Pretendard | 14px (0.88rem) | 400 | normal | normal | Metadata |
| Small Bold | Pretendard | 12px (0.75rem) | 700 | 1.50 | normal | Tags, counts |
| Small | Pretendard | 12px (0.75rem) | 400 | normal | normal | Fine print |
| Badge | Pretendard | 10.5px (0.66rem) | 600 | 1.33 | normal | `text-transform: capitalize` |
| Micro | Pretendard | 10px (0.63rem) | 400 | normal | normal | Smallest text |

### Principles
- **Bold/regular binary**: Most text is either 700 (bold) or 400 (regular), with 600 used sparingly. This creates a clear visual hierarchy through weight contrast rather than size variation.
- **Wide tracking, not uppercase**: Action labels keep the reference's wide letter-spacing (1.4px–2px) for a systematic feel, but the legacy uppercase convention is dropped — it is a Latin-only artifact, and FitMate's Korean copy stays sentence-case 존댓말 (invitational, never shouting).
- **Compact sizing**: The range is 10px–24px — narrower than most systems. The type is compact and functional, designed for scanning a dashboard at a glance, not reading articles — it serves the "show only the one line that matters" goal.
- **Korean-first coverage**: Pretendard carries the full Korean glyph set as a first-class citizen, since Korean copy ships on every FitMate screen; the Latin set stays geometric-humanist to keep numbers and metrics crisp.

## 4. Component Stylings

### Buttons

**Primary CTA (FitMate Green)**
- Background: `#1ed760`
- Text: `#000000`
- Border: none
- Radius: 9999px
- Padding: 12px 32px
- Font: 14px / 700 / Pretendard
- Hover: scale(1.04) + brightness shift
- Use: Primary brand CTA — "오늘 칸 열기", "목표 시작하기", save/confirm moments

**Dark Pill**
- Background: `#1f1f1f`
- Text: `#ffffff`
- Border: none
- Radius: 9999px
- Padding: 8px 16px
- Font: 14px / 700 / Pretendard
- Use: Navigation pills, secondary actions on dark surfaces

**Dark Large Pill**
- Background: `#181818`
- Text: `#ffffff`
- Border: none
- Radius: 500px
- Padding: 16px 43px
- Font: 16px / 700 / Pretendard
- Use: Primary app navigation buttons

**Light Pill**
- Background: `#ffffff`
- Text: `#121212`
- Border: none
- Radius: 500px
- Padding: 16px 48px
- Font: 16px / 700 / Pretendard
- Use: Light-mode CTAs (랜딩/소개 페이지)

**Outlined Pill**
- Background: transparent
- Text: `#ffffff`
- Border: 1px solid `#7c7c7c`
- Radius: 9999px
- Padding: 4px 16px 4px 36px
- Font: 14px / 700 / Pretendard
- Use: Secondary actions (습관 추가, 항목 선택) — asymmetric padding accommodates icon

**Circular Icon Control**
- Background: `#1f1f1f`
- Text: `#ffffff`
- Border: none
- Radius: 50%
- Padding: 12px
- Font: 14px / 700 / Pretendard
- Hover: scale(1.06)
- Use: Compact circular controls (기록 추가, 이전/다음 등)

### Inputs

**Search**
- Background: `#1f1f1f`
- Text: `#ffffff`
- Border: 1px solid transparent
- Radius: 500px
- Padding: 12px 16px 12px 48px
- Font: 14px / 400 / Pretendard
- Placeholder: `#b3b3b3`
- Focus: 1px solid `#000000`
- Use: Top-bar search — pill-shaped, icon-prefixed

**Default**
- Background: `#1f1f1f`
- Text: `#ffffff`
- Border: 1px solid `#7c7c7c`
- Radius: 4px
- Padding: 8px 12px
- Font: 14px / 400 / Pretendard
- Placeholder: `#b3b3b3`
- Focus: 1px solid `#1ed760`
- Use: 기록 입력, 목표 설정 폼

### Cards

**Progress / Recommendation Card**
- Background: `#181818`
- Text: `#ffffff`
- Border: none
- Radius: 8px
- Padding: 16px
- Shadow: none
- Hover: background `#1f1f1f` (slight lift) + scale(1.02)
- Use: Grid card surface — metric/chart on top, title/subtitle below

**Elevated**
- Background: `#181818`
- Text: `#ffffff`
- Border: none
- Radius: 8px
- Padding: 16px
- Shadow: `rgba(0,0,0,0.3) 0px 8px 8px`
- Use: Summary card, sticky/floating surfaces

### Badges

**Active Status**
- Background: transparent
- Text: `#1ed760`
- Border: none
- Radius: 2px
- Padding: 0
- Font: 11px / 700 / Pretendard
- Use: In-progress / on-track indicator (small green text + icon, e.g. 오늘 기록 완료)

**Tag**
- Background: `#3a3a3a`
- Text: `#ffffff`
- Border: none
- Radius: 4px
- Padding: 2px 8px
- Font: 11px / 700 / Pretendard
- Use: Goal/habit tag on a card header (운동, 식단)

### Navigation
- Dark sidebar with Pretendard 14px weight 700 for active, 400 for inactive
- `#b3b3b3` muted color for inactive items, `#ffffff` for active
- Circular icon buttons (50% radius)
- FitMate wordmark top-left in green

---

<!-- Transformation note: All visual tokens above (color values, radii, padding, shadows, type scale/weight/tracking) are retained byte-for-byte from a verified reference design system. Component *use* descriptions and CTA labels were rewritten for FitMate; the font family was substituted (proprietary → Pretendard) for Korean coverage. No numeric values were changed. -->
**Visual tokens:** retained from reference (verified live-DOM source); values unchanged.
**Brandfit:** component use cases, naming, and CTA labels rewritten on docs/brandvoice.md (FitMate). Font family substituted SpotifyMixUI → Pretendard.

## 5. Layout Principles

### Spacing System
- Base unit: 8px
- Scale: 1px, 2px, 3px, 4px, 5px, 6px, 8px, 10px, 12px, 14px, 15px, 16px, 20px

### Grid & Container
- Sidebar (fixed) + main content area
- Grid-based metric / progress cards
- Full-width summary bar at bottom
- Responsive content area fills remaining space

### Whitespace Philosophy
- **Dark compression**: Content sits densely — metric grids, trend lists, and navigation are tightly spaced. The dark background provides visual rest between elements without needing large gaps.
- **Content density over breathing room**: This is a dashboard, not a marketing site. Every pixel serves the "see your progress at a glance" experience — but density never tips into clutter; the one line that matters always reads first.

### Border Radius Scale
- Minimal (2px): Badges, explicit tags
- Subtle (4px): Inputs, small elements
- Standard (6px): Chart / media containers, cards
- Comfortable (8px): Sections, dialogs
- Medium (10px–20px): Panels, overlay elements
- Large (100px): Large pill buttons
- Pill (500px): Primary buttons, search input
- Full Pill (9999px): Navigation pills, search
- Circle (50%): Icon controls, avatars, icons

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Base (Level 0) | `#121212` background | Deepest layer, page background |
| Surface (Level 1) | `#181818` or `#1f1f1f` | Cards, sidebar, containers |
| Elevated (Level 2) | `rgba(0,0,0,0.3) 0px 8px 8px` | Dropdown menus, hover cards |
| Dialog (Level 3) | `rgba(0,0,0,0.5) 0px 8px 24px` | Modals, overlays, menus |
| Inset (Border) | `rgb(18,18,18) 0px 1px 0px, rgb(124,124,124) 0px 0px 0px 1px inset` | Input borders |

**Shadow Philosophy**: FitMate uses notably heavy shadows for a dark-themed dashboard. The 0.5 opacity shadow at 24px blur creates a quiet "floating in darkness" effect for dialogs and menus, while the 0.3 opacity at 8px blur provides a more subtle card lift. The unique inset border-shadow combination on inputs creates a recessed, tactile quality.

## 7. Do's and Don'ts

### Do
- Use near-black backgrounds (`#121212`–`#1f1f1f`) — depth through shade variation
- Apply FitMate Green (`#1ed760`) only for the on-track signal, active states, and primary CTAs
- Use pill shape (500px–9999px) for all buttons — circular (50%) for compact icon controls
- Apply wide letter-spacing (1.4px–2px) on action labels; keep Korean copy sentence-case 존댓말
- Keep typography compact (10px–24px range) — this is a focused dashboard, not a magazine
- Use heavy shadows (`0.3–0.5 opacity`) for elevated elements on dark backgrounds
- Let chart and progress data provide color — the chrome itself is achromatic

### Don't
- Don't use FitMate Green decoratively or on backgrounds — it's the functional "go" signal only
- Don't use light backgrounds for primary surfaces — the dark, focused canvas is core
- Don't skip the pill/circle geometry on buttons — square buttons break the identity
- Don't use thin/subtle shadows — on dark backgrounds, shadows need to be heavy to be visible
- Don't add additional brand colors — green + achromatic grays is the complete palette
- Don't use relaxed line-heights — the typography is compact and dense
- Don't expose raw gray borders — use shadow-based or inset borders instead
- Don't uppercase Korean labels or use 명령조 CTAs — labels stay sentence-case and invitational

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile Small | <425px | Compact mobile layout |
| Mobile | 425–576px | Standard mobile |
| Tablet | 576–768px | 2-column grid |
| Tablet Large | 768–896px | Expanded layout |
| Desktop Small | 896–1024px | Sidebar visible |
| Desktop | 1024–1280px | Full desktop layout |
| Large Desktop | >1280px | Expanded grid |

### Collapsing Strategy
- Sidebar: full → collapsed → hidden
- Card grid: 5 columns → 3 → 2 → 1
- Summary bar: maintained at all sizes
- Search: pill input maintained, width adjusts
- Navigation: sidebar → bottom bar on mobile

## 9. Agent Prompt Guide

### Quick Color Reference
- Background: Near Black (`#121212`)
- Surface: Dark Card (`#181818`)
- Text: White (`#ffffff`)
- Secondary text: Silver (`#b3b3b3`)
- Accent: FitMate Green (`#1ed760`)
- Border: `#4d4d4d`
- Error: Negative Red (`#f3727f`)

### Example Component Prompts
- "Create a dark card: #181818 background, 8px radius. Title at 16px Pretendard weight 700, white text. Subtitle at 14px weight 400, #b3b3b3. Shadow rgba(0,0,0,0.3) 0px 8px 8px on hover."
- "Design a pill button: #1f1f1f background, white text, 9999px radius, 8px 16px padding. 14px Pretendard weight 700, sentence-case Korean label, letter-spacing 1.4px (no uppercase)."
- "Build a circular icon control: #1f1f1f background, white icon, 50% radius, 12px padding."
- "Build a primary CTA: FitMate Green (#1ed760) background, #000000 label, 9999px radius, 12px 32px padding."
- "Create search input: #1f1f1f background, white text, 500px radius, 12px 48px padding. Inset border: rgb(124,124,124) 0px 0px 0px 1px inset."
- "Design navigation sidebar: #121212 background. Active items: 14px weight 700, white. Inactive: 14px weight 400, #b3b3b3."

### Iteration Guide
1. Start with #121212 — everything lives in near-black darkness
2. FitMate Green for functional highlights only (on-track signal, active state, primary CTA)
3. Pill everything — 500px for large, 9999px for small, 50% for circular
4. Wide tracking on buttons, sentence-case Korean — systematic feel without uppercase shouting
5. Heavy shadows (0.3–0.5 opacity) for elevation — light shadows are invisible on dark
6. Chart and progress data provide the color — the chrome stays achromatic

## 10. Voice & Tone

FitMate's voice is **clear, understated, alongside, and trustworthy** — it sounds like a smart running mate keeping pace beside you, stripping away the clutter of numbers to point out the one line you need to see, and genuinely celebrating with you when you move forward. It is a companion who runs *next to* you, never a coach instructing from in front. The default register is quiet and tidy; the one place the volume jumps is a real achievement, where the tone lifts into honest, shared delight. It never pushes with anxiety, urgency, guilt, or lecturing — that restraint is the whole reason FitMate exists (the antidote to clinical-app fatigue).

The default copy register is Korean 존댓말 (~해요체), casual-but-polite, sentence-case — friendly like a peer, never the stiff formal register and never 명령조.

| Context | Tone (Korean copy preserved) |
|---|---|
| Onboarding / first screen | Light and reassuring, zero pressure. *"30초면 돼요. 나이랑 몸무게만 알려주면 목표를 잡아드릴게요."* |
| Empty state | Understated, offer only the next single step. *"아직 기록이 없어요. 오늘 몸무게부터 살짝 찍어볼까요?"* |
| Success / completion | Enthusiasm at its peak, celebrate together. *"한 칸 채웠어요 ✨ 목표선보다 앞서 있어요!"* |
| Goal reached (big win) | Fuss is welcome, celebrate sincerely. *"와, 도착했어요! 🎉 14주 동안 -7kg, 진짜 해냈어요."* |
| Error / notice | Lower the boldness, max "alongside" tone, never blame the user. *"기록이 잠깐 안 됐어요. 다시 한 번만 눌러줄래요?"* |
| Diagnosis (trend) | Clarity + trust at max, stated calmly. *"목표선보다 살짝 앞서요. 이 속도면 9/20보다 빨리 도착해요."* |
| Peer comparison | Comparison as motivation, never judgement, zero pressure. *"비슷한 조건 1,240명 속에서 상위 22%예요. 좋은 흐름이에요."* |
| Push notification | Minimal, restrained — a soft invitation, never nagging. *"오늘 몸무게 찍어둘까요? 1분이면 돼요."* |
| Landing / intro | Clear, direct, one line of value. *"기록하는 앱 말고, 잘 가고 있는지 한눈에 보여주는 다이어트 대시보드."* |

**Voice samples** (unverified planning copy — new service; reflects intended voice, not live UI)
- Signature diagnosis line: *"잘 가는 중"* — FitMate's signature message.
- Empty state: *"아직 기록이 없어요. 오늘 몸무게부터 살짝 찍어볼까요?"*
- Understated achievement: *"한 칸 채웠네요. 오늘도 충분했어요."*
- Reassuring confirmation: *"이 속도면 목표일에 충분히 도착해요. 지금처럼만 가면 돼요."*

**Forbidden phrases.** Anxiety/urgency pushes — *"이대로면 못 채워요 / 늦어요"* (the absolute red line). Lecturing or arrogance — *"제 데이터상 당신은…"* (the most-guarded overreach). Guilt jabs — *"또 안 하셨네요 / 어제 많이 드셨네요"*. Commands — *"당장 기록하세요 / ~해야 합니다"*. Jargon and English abbreviations — *"BMR·TDEE·NEAT 대비…"* (the source of clinical-app fatigue). Peer comparison used as a verdict — *"평균보다 느립니다 / 하위권"*. Clerical, robotic phrasing — *"정상적으로 처리되었습니다"*. Cheering from in front — *"파이팅! 할 수 있어요!"* (front-of-you coach, not beside-you mate). Exclamation-mark and emoji clutter on everyday screens (reserved for celebration only — see Document Policies).

## 11. Principles

1. **The data is the design system.** Color, mood, focus — all come from the progress data: the trend chart, the goal line, the one-line diagnosis. The chrome stays neutral so the data reads. *UI implication:* container backgrounds default to `#121212` Canvas Night; only the active chart/metric carries accent color.
2. **One green for one signal.** `#1ed760` Brand Green is reserved for the **on-track "go" signal** and affirmative states (success, active, primary CTA). Using it on secondary actions dilutes the signal. *UI implication:* the on-track indicator and primary CTA are filled green; secondary actions (습관 추가, 항목 선택) use neutral fills.
3. **Wide tracking signals "label", not "shout".** The wide letter-spacing reads as systematic, calm categorization, not aggression. The legacy uppercase convention is dropped — it does not apply to Korean. *UI implication:* all action labels stay sentence-case 존댓말; tracking (1.4px–2px) supplies the systematic feel.
4. **The diagnosis line carries the brand.** The signature "잘 가는 중" verdict, trend summaries, achievement copy — this is where FitMate's voice actually lives. Chrome stays minimal precisely so that one line can land. *UI implication:* don't crowd the page; let the diagnosis and the headline metric dominate, everything else recedes.
5. **Heavy shadows on dark.** Light shadows disappear on `#121212`. FitMate uses `rgba(0,0,0,0.5) 0 8px 24px` opacity 0.5 to lift floating elements. *UI implication:* on dark themes, shadows must be 0.3+ opacity to read; on light reverse, never use 0.5 opacity (would look heavy).

## 12. States

| State | Treatment (Korean UI copy preserved) |
|---|---|
| **Empty (no records yet)** | Centered 24px white text *"아직 기록이 없어요. 오늘 몸무게부터 살짝 찍어볼까요?"* + Brand Green button *"오늘 기록하기"* 9999px. No illustration |
| **Empty (peer comparison, not enough data)** | *"아직 비교할 데이터가 모이는 중이에요."* 14px `#b3b3b3`. Suggestion below: *"며칠 더 기록하면 비슷한 사람들 속 내 위치를 보여드릴게요."* |
| **Loading (dashboard / chart)** | Skeleton blocks `#1f1f1f` with subtle `#292929` shimmer. Maintains exact final-content dimensions |
| **Loading (sidebar refreshing)** | Skeleton blocks `#1f1f1f` with subtle `#292929` shimmer. Maintains exact final-content dimensions |
| **Error (record save failed)** | Toast bottom-center, `rgba(40,40,40,0.95)` bg / white text / 6px radius. *"기록이 잠깐 안 됐어요. 다시 한 번만 눌러줄래요?"* with retry chevron. Never blames the user |
| **Error (network offline)** | Top banner persistent, dark bg + Brand Green retry pill. *"잠깐 연결이 끊겼어요. 곁에서 다시 시도할게요."* Cached view stays visible |
| **Success (record saved)** | Indicator fills Brand Green, toast *"한 칸 채웠어요 ✨ 목표선보다 앞서 있어요!"* auto-dismiss 2s. Always rollback-able by tapping again |
| **Success (habit checked)** | Control fills, label toggles quietly. No toast, no fanfare — *"오늘도 충분했어요"* level, quiet confirmation |
| **Skeleton (Home / dashboard)** | Vertical column of `#1f1f1f` rectangles, no shimmer on first paint, shimmer added if loading > 800ms |
| **Skeleton (summary bar)** | Square `#1f1f1f` block, 16px radius, no shimmer — always replaced quickly |
| **Disabled** | 0.5 opacity on the entire control. Brand Green never goes disabled — the affordance is removed (button hidden) instead |
| **Goal reached (recap)** | Dedicated experience — story-format full-screen with Brand Green accent + data-driven typography. *"와, 도착했어요! 🎉"* The one moment FitMate breaks its restraint and celebrates loud (period recap, "이번 달 이만큼 변했어요") |

## 13. Motion & Easing

**Durations**:

| Token | Value | Use |
|---|---|---|
| `motion-instant` | 0ms | Selection commits, toggle |
| `motion-fast` | 200ms | Chart value transition, hover reveals, indicator fill |
| `motion-standard` | 300ms | Modal / sheet enter / exit |
| `motion-slow` | 500ms | Card expand-to-full-screen, recap transition |
| `motion-spring` | variable | Slider release (목표 설정 등), scrub release |

**Easings**:

| Token | Curve | Use |
|---|---|---|
| `ease-enter` | `cubic-bezier(0.2, 0.6, 0.25, 1)` | Sheets, modals, full-screen player |
| `ease-exit` | `cubic-bezier(0.4, 0.0, 1, 1)` | Dismiss |
| `ease-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Indicator fill (slight overshoot) |

**Motion rules.**
1. **Values transition, they don't jump.** Chart and metric changes animate the value (crossfade / tween over 200ms) rather than snapping — it preserves the continuity of "the same journey, just updated," and keeps the dashboard calm.
2. **Brand Green never animates color.** No green-to-grey transitions. The on-track indicator is a binary state; transition is via icon/fill swap, not color tween — the "go" signal stays unambiguous.
3. **Gradient is reserved for the recap.** The full-screen goal-reached / period-recap experience uses a 60-fps gradient (accent → Canvas Night), animated only on entry, not continuously — the one place the calm discipline lifts.
4. **`prefers-reduced-motion: reduce`** disables value crossfades (instant update), disables the recap gradient animation, keeps spring releases (sliders) but reduces overshoot to 0.

---

<!-- Brandfit transformation (2026-06-12): Visual tokens (colors, type scale/weight/tracking, spacing, radii, shadows, motion duration/easing values) are retained byte-for-byte from a verified reference design system. Meta and voice (frontmatter, naming, §1 rationale, §10 Voice & Tone, §11 Principles rationale, §12 States copy, §13 Motion rules) were rewritten on docs/brandvoice.md (FitMate). Sections removed: Brand Narrative, Personas (redundant with brandvoice/PRD). Font family substituted SpotifyMixUI → Pretendard for Korean coverage. Color values were intentionally kept — #1ed760 reframed as the "on-track" signal, not changed. -->
**Visual tokens:** retained from reference (verified live-DOM source); no numeric values changed.
**Meta & voice:** rewritten on docs/brandvoice.md (FitMate) — voice samples are unverified planning copy for a new service.
**Color decision:** values kept as requested; `#1ed760` renamed FitMate Green and reframed as the functional on-track signal (intentionally scarce accent).
**Removed:** Brand Narrative, Personas (redundant with brandvoice / PRD).
**Conflicts resolved:** emoji policy reconciled to brandvoice (everyday = none, celebration = sparing); uppercase CTA convention dropped for Korean copy.


---

## Included Components

The following components are part of this design system:

- Button
- Input
- Table
- Card
- Badge
- Tabs
- Dialog


---

## Iconography & SVG Guidelines

### Icon Library

**Chosen library: Lucide React** (`lucide-react`) — see `runtime_deps.icons` in the frontmatter. Uniform 2px outline, neutral and clean, 1,400+ icons, tree-shakeable, consistent 24x24 grid. It matches both the reference's outline icon style (1.5–2px stroke) and FitMate's clear / understated / trustworthy voice — calm and legible, never playful clutter.

Use this one library everywhere. Do not mix icon libraries within the same project. (Alternatives considered: Phosphor for more warmth, Heroicons for a Tailwind stack — Lucide chosen as the neutral default that best fits the dashboard's calm clarity.)

### SVG Usage Rules

- All icons must be inline SVG components (not `<img>` tags) for color and size control.
- Icon size follows the type scale: 16px (inline), 20px (buttons), 24px (standalone).
- Icon color inherits from `currentColor` -- never hard-code fill/stroke colors.
- For custom/brand icons, export as SVG components with `currentColor` fills.
- Stroke width: 1.5px-2px for outline icons. Keep consistent across the project.

### Icon Sizing Scale

| Context | Size | Usage |
|---------|------|-------|
| Inline text | 16px (1rem) | Badges, labels, breadcrumbs |
| Button icon | 18px (1.125rem) | Icon buttons, CTA icons |
| Standalone | 24px (1.5rem) | Navigation, card icons |
| Feature | 32-48px | Hero sections, empty states |

### SVG Optimization

- Run all custom SVGs through SVGO before committing.
- Remove unnecessary attributes: `xmlns`, `xml:space`, editor metadata.
- Use `viewBox` instead of fixed `width`/`height` for scalability.


---

## Document Policies

### Emoji Policy

Emojis are not used in functional UI — components, labels, status indicators, navigation, or documentation. Use SVG icons from the chosen icon library (Lucide) instead; emojis render inconsistently across platforms and break visual coherence.

- Status indicators: use colored dots or icon components, not emoji.
- Section markers: use text prefixes ("DO:" / "DON'T:") or icons, not checkmark/cross emojis.
- Navigation: use icon components, not emoji.

**One brand exception (per docs/brandvoice.md):** in *celebration / success copy only* — a saved record, a habit completed, a goal reached — a single restrained emoji (e.g. `✨`, `🎉`) is permitted as part of the voice. Everyday screens (dashboards, diagnosis, empty states, errors, push) stay emoji-free. This is the one place FitMate lifts its quiet discipline; never decorative, never more than one.

### Format Compliance

This document follows the Google Stitch DESIGN.md 9-section format:
1. Visual Theme & Atmosphere
2. Color Palette & Roles
3. Typography Rules
4. Component Stylings
5. Layout Principles
6. Depth & Elevation
7. Do's and Don'ts
8. Responsive Behavior
9. Agent Prompt Guide

Extended with:
- Iconography & SVG Guidelines
- Document Policies

Total target length: 250-400 lines. Keep sections concise and actionable.
