# UKG SKO Prototype - Visual Guide

## Figma Link
**https://www.figma.com/proto/XLxTZhPlWRx8mVJBlVIYxy/UKG---SKO?page-id=5272%3A272657&node-id=5272-276328**

---

## Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
├─────────────────────────────────────────────────────────────────┤
│ Link 1 > Link 2 > Link 3 > Link 4                              │
│                                                                 │
│ Positions [DRAFT]                    [Download] [More]         │
│ Create position                                                 │
│ 25213645 • San Jose, CA • [Sourcing Pipeline]                  │
├─────────────────────────────────────────────────────────────────┤
│ STEPPER                                                         │
│ [✓] [✓] [✓] [✓] [✓] [●] [○] [○]                               │
│ Fill → Approval → Calibration → Interview → Review → ...       │
├─────────────────────────────────────────────────────────────────┤
│ TABS                                                            │
│ Overview(88) | My positions(8) | Feedback(12) | Approvals(2)   │
├─────────────────────────────────────────────────────────────────┤
│ METRICS DASHBOARD                                               │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│ │ Live     │ │ Tasks    │ │ Review   │ │ Hiring   │        │
│ │ 124 hrs  │ │ 85 tasks │ │ 7 need   │ │ 1,240    │        │
│ │ +15%     │ │ +12%     │ │ Ask AI   │ │ 115%     │        │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘        │
│                                                               │
│ Applicants: 37k/30k | Screening: 175/200 | Interviews: 18/20│
├─────────────────────────────────────────────────────────────────┤
│ POSITION LIST                                                   │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ Enterprise Account Executive        [Open] [Download] [•] │  │
│ │ 25213645 • San Jose, CA • 23 days open                 │  │
│ │ Position health: ████████░░ 92%                         │  │
│ │ Avg match score: 42                                      │  │
│ └──────────────────────────────────────────────────────────┘  │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ Sales Development Representative (SDR) [Draft] [•]      │  │
│ │ 25213265 • Denver, CO • 7 days open                    │  │
│ │ Position health: ████████░░ 84%                         │  │
│ │ Avg match score: 36                                      │  │
│ └──────────────────────────────────────────────────────────┘  │
│ ... (more positions)                                          │
│                                                               │
│ 1-10 of 90 | 10 per page | Page 1 of 9                       │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Details

### 1. HEADER SECTION
```
┌────────────────────────────────────────────────────────────┐
│ Link 1 > Link 2 > Link 3 > Link 4                          │
│                                                            │
│ Positions [DRAFT]                    [⬇] [⋮]               │
│ Create position                                            │
│ 25213645 • San Jose, CA • [Sourcing Pipeline]             │
└────────────────────────────────────────────────────────────┘
```

**Elements:**
- Breadcrumb: 4-level navigation
- Title: "Positions" with DRAFT badge
- Subtitle: "Create position"
- Metadata: Position ID, Location, Status badge
- Actions: Download and More menu buttons

---

### 2. STEPPER COMPONENT
```
Step 1: ✓ Fill requisition form
Step 2: ✓ Request approval
Step 3: ✓ Calibration
Step 4: ✓ Interview plan
Step 5: ✓ Review and send
Step 6: ● Request approval (ACTIVE)
Step 7: ○ Review
Step 8: ○ Step Label
```

**Visual:**
```
[✓]──[✓]──[✓]──[✓]──[✓]──[●]──[○]──[○]
 1    2    3    4    5    6    7    8
```

---

### 3. TABS NAVIGATION
```
┌────────────────────────────────────────────────────────┐
│ Overview(88) | My positions(8) | Feedback(12) |       │
│ Approvals(2) | All positions(24)                       │
└────────────────────────────────────────────────────────┘
```

**Active tab highlighted in blue with badge counts**

---

### 4. METRICS CARDS
```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ Live updates    │  │ Tasks           │  │ Review needed   │  │ Monthly hiring  │
│                 │  │                 │  │                 │  │                 │
│ 124 hrs saved   │  │ 85 tasks        │  │ 7 need review   │  │ 1,240           │
│ +15% ↗          │  │ +12% ↗          │  │ Ask AI agent →  │  │ 115%            │
│                 │  │                 │  │                 │  │ Sep goal: 960   │
└─────────────────┘  └─────────────────┘  └─────────────────┘  └─────────────────┘
```

**Additional Metrics:**
- Applicants: 37k / 30k
- Screening: 175/200  
- Interviews: 18/20

---

### 5. POSITION LIST ITEMS
```
┌────────────────────────────────────────────────────────────────────┐
│ Enterprise Account Executive        [Open]          [⬇] [⋮]       │
│ 25213645 • 📍 San Jose, CA • 📅 23 days open                      │
│                                                                    │
│ Position health:  ████████░░ 92%                                  │
│ Avg match score:  42                                              │
└────────────────────────────────────────────────────────────────────┘
```

**Each position shows:**
- Title and status badge (Open/Draft)
- Position ID, Location, Days open
- Position health bar (percentage)
- Average match score
- Action buttons (Download, More)

---

## Color Scheme

- **Primary Blue:** `#0D6D9E` (ukg-blue) - Links, active states
- **Primary Green:** `#13A85A` (ukg-green) - Success indicators
- **Dark:** `#0F3528` (ukg-dark) - Text
- **Status Colors:**
  - Open: Green badge
  - Draft: Yellow badge
  - Health bars: Green gradient

---

## Typography

- **Font:** Gilroy (SemiBold, 600 weight)
- **Headings:** 24px, Bold
- **Body:** 14px, Regular
- **Labels:** 12px, Medium

---

## Interactive Elements

1. **Breadcrumb links** - Navigate between pages
2. **Tab switching** - Changes content view
3. **Stepper** - Shows workflow progress
4. **Position cards** - Clickable, hover states
5. **Action buttons** - Download, More menu
6. **Badge counts** - Show item counts per tab

---

## Data Structure

### Positions Array:
```typescript
{
  id: string
  title: string
  positionId: string
  location: string
  status: 'Open' | 'Draft'
  daysOpen: number
  health: number (0-100)
  matchScore: number
}
```

### Metrics:
- Live updates: 124 hrs saved (+15%)
- Tasks: 85 tasks (+12%)
- Review needed: 7 items
- Monthly hiring: 1,240 (115% of goal)

---

## Implementation Status

✅ Header component - Complete
✅ Stepper component - Complete  
✅ Tabs component - Complete
✅ Metrics Dashboard - Complete
✅ Position List - Complete

**All components match the Figma design and are ready to use!**
