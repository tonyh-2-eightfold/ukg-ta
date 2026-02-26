# Figma File Analysis: UKG / SKO

## File Information
- **File Name:** UKG / SKO
- **File Key:** XLxTZhPlWRx8mVJBlVIYxy
- **Last Modified:** January 26, 2026
- **Version:** 2313436970962377873
- **Canvas:** Knowledge Worker

## Target Node (5272:276328)
- **Type:** Block (INSTANCE)
- **Component:** Part of the Header component set

---

## Design Structure

### 1. Header Component Set
The header has multiple variants:
- **Default Variant:** Full header with breadcrumb, title, stepper, tabs, and metadata
- **Variant2:** Simplified header with breadcrumb and title only

#### Header Elements:

**Breadcrumb Navigation:**
- Link 1 → Link 2 → Link 3 → Link 4
- Uses Material Design Icons
- Includes dropdown menus

**Title Section:**
- Main Title: "Positions"
- Subheading: "Create position"
- Action Buttons: Download (multiple instances)
- Badge: "DRAFT"
- Toolbar with various action buttons

**Metadata:**
- Position ID: 25213645
- Location: San Jose, CA
- Status Badge: "Sourcing Pipeline"
- Tags: Various status indicators

**Stepper Component:**
Multi-step workflow indicator showing:
1. Fill requisition form
2. Request approval
3. Calibration
4. Interview plan
5. Review and send
6. Request approval (again)
7. Review
8. Additional steps (8, 9)

**Tab Navigation:**
- Overview (88)
- My positions (8)
- Feedback (12)
- Approvals (2)
- All positions (24)
- Additional tabs with badges/counts

---

### 2. Main Content Areas

#### Dashboard Metrics:
- **Live updates:** 124 hrs saved (+15%)
- **Tasks:** 85 tasks (+12%)
- **Review needed:** 7 need review
- **AI Agent:** "Ask AI agent" button

#### Goals Section:
- **Goals this week:** Nov 3 - 8
- **Past weeks** comparison

#### Hiring Metrics:
- **Applicants:** 37k / 30k
- **Screening:** 175/200
- **Interviews:** 18/20

#### Monthly Hiring Goals:
- **Hired:** 1,240 (115% of Sep goal: 960)
- **Time to hire (days):** Tracking over months (J, F, M, A, M, J)
- **Candidate match score:** 4.5 (115% of Sep goal: 4.5)
- **Offer acceptance rate:** 84% (115% of Sep goal: 80%)

---

### 3. Position Listings

#### Position Types Found:
1. **Enterprise Account Executive**
   - ID: 25213645
   - Location: San Jose, CA
   - Status: Open, Draft
   - Priority indicator

2. **Sales Development Representative (SDR)**
   - Multiple listings
   - Locations: Denver, CO; San Jose, CA
   - Status: Open, Draft

3. **Solutions Consultant**
   - Locations: Denver, CO; New York, NY
   - Status: Open, Draft

4. **Partnerships Manager**
   - Location: Bangalore, India
   - Status: Open, Draft

#### Position Details Tracked:
- **Days open:** Various (5-42 days)
- **Position health:** Scores (25-96)
- **Avg match score:** For interviewing candidates (3-88)
- **Diversity metrics:** Female representation tracking
- **Recruitment funnel:** Shows progression (25 → 18 → 5 → 0d)

---

### 4. Search & AI Features

- **Search Interface:** "Search or ask Bryte"
- **Placeholder:** "Search Pages, People, and Content"
- **AI Agent Integration:** "Ask AI agent" functionality
- **Welcome Message:** "Welcome, Alexandra"

---

### 5. UI Components Used

#### Material Design Icons:
- Chevron down (󰅀)
- Various custom icons (󱅾, 󰿟, 󰧞, 󰔔, etc.)
- Navigation icons
- Status indicators

#### Component Types:
- **Buttons:** Primary buttons, toolbar buttons, action buttons
- **Badges:** Status badges, count badges, non-interactive badges
- **Tabs:** Tab bar with scrollable tabs, badges
- **Stepper:** Multi-step workflow indicator
- **Breadcrumb:** Navigation breadcrumb with links
- **Metadata:** Position metadata display
- **Filters:** Filter components for sorting/filtering

#### Design System:
- Uses **Gilroy** font family (SemiBold, 600 weight)
- Material Design Icons
- Color variables and design tokens
- Responsive layout with auto-sizing

---

### 6. Key Features

1. **Position Management Dashboard**
   - View all open positions
   - Track position health and metrics
   - Monitor recruitment funnel

2. **Workflow Management**
   - Multi-step approval process
   - Status tracking (Draft, Open, etc.)
   - Priority indicators

3. **Analytics & Reporting**
   - Monthly hiring goals tracking
   - Time to hire metrics
   - Candidate match scores
   - Offer acceptance rates

4. **AI Integration**
   - Search functionality with AI agent
   - "Ask Bryte" feature
   - Automated insights

5. **Filtering & Sorting**
   - Location filters
   - Department filters
   - Sort by options (Latest first)
   - Tab-based filtering

---

## Design Patterns

### Layout Structure:
- **Header:** Fixed header with navigation and actions
- **Stepper:** Horizontal workflow indicator
- **Tabs:** Tab-based content organization
- **Content Area:** Scrollable list/grid of positions
- **Sidebar/Filters:** Filter and sort options

### Color Scheme:
- Uses design tokens/variables
- Status-based color coding (Draft, Open, etc.)
- Badge colors for metrics

### Typography:
- **Primary Font:** Gilroy (SemiBold)
- **Font Sizes:** Various (14px for links, larger for titles)
- **Line Heights:** Pixel-based and percentage-based

---

## Component Hierarchy

```
Document
└── Knowledge Worker (Canvas)
    └── Local components (Section)
        └── Header (Component Set)
            ├── Property 1=Default (Component)
            │   ├── Top (Frame)
            │   │   ├── Breadcrumb (Instance)
            │   │   ├── Title (Frame)
            │   │   └── Metadata (Instance)
            │   ├── Stepper (Frame)
            │   └── Tabs (Frame)
            └── Property 1=Variant2 (Component)
                └── Simplified header structure
```

---

## Next Steps

To implement this design, you would need:
1. Extract exact dimensions and spacing
2. Get color values from design tokens
3. Identify all component variants
4. Map out interactions and states
5. Extract icon assets
6. Understand the data structure for positions

Would you like me to extract specific design specifications, component details, or help implement any particular part of this design?
