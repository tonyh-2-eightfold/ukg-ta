# UKG SKO Dashboard

A modern React + TypeScript implementation of the UKG Sales Kickoff Knowledge Worker dashboard, based on the Figma design.

## Features

- ✅ **Header Component** - Breadcrumb navigation, title, metadata, and action buttons
- ✅ **Stepper Component** - Multi-step workflow indicator
- ✅ **Tabs Component** - Tab navigation with badge counts
- ✅ **Metrics Dashboard** - Key performance indicators and hiring metrics
- ✅ **Position List** - Detailed position listings with health scores and match metrics
- ✅ **Responsive Design** - Mobile-friendly layout with Tailwind CSS
- ✅ **Modern UI** - Clean, professional interface matching the Figma design

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Git

This project is a Git repository. If you see **"could not write config file .git/config: Operation not permitted"** when running `git init` or `git config` inside Cursor’s terminal, that’s due to the integrated terminal sandbox. Use either approach:

1. **Run Git in your system terminal** (Terminal.app, iTerm, etc.) from the project folder:
   ```bash
   cd /path/to/UKG
   git status
   git add .
   git commit -m "Your message"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. **Edit `.git/config` in the editor** to add remotes or other settings (e.g. add `[remote "origin"]` and `url = ...` under `.git/config`).

## Deploy to Netlify

The project is set up for Netlify with `netlify.toml`:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **SPA redirect:** All routes serve `index.html` so React Router works.

**Option A – Connect Git (recommended)**  
1. Push this repo to GitHub/GitLab/Bitbucket.  
2. In [Netlify](https://app.netlify.com): **Add new site → Import an existing project**.  
3. Choose your repo; Netlify will use the `netlify.toml` settings.  
4. Deploy.

**Option B – Deploy from CLI**  
1. Install Netlify CLI: `npm i -g netlify-cli`  
2. From the project root: `npm run build && netlify deploy --prod`  
3. Follow the prompts (create site, link to existing, or use current directory).

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Header with breadcrumb and metadata
│   ├── Stepper.tsx         # Workflow stepper component
│   ├── Tabs.tsx            # Tab navigation component
│   ├── MetricsDashboard.tsx # Metrics and KPIs
│   └── PositionList.tsx    # Position listings
├── App.tsx                 # Main app component
├── main.tsx                # Entry point
└── index.css               # Global styles
```

## Components

### Header
- Breadcrumb navigation
- Page title with status badge
- Position metadata (ID, location, status)
- Action buttons (Download, More)

### Stepper
- 8-step workflow visualization
- Shows completed, active, and pending steps
- Visual progress indicators

### Tabs
- Overview, My positions, Feedback, Approvals, All positions
- Badge counts for each tab
- Active state highlighting

### Metrics Dashboard
- Live updates (hours saved)
- Tasks count
- Review needed
- Monthly hiring goals
- Applicant, screening, and interview metrics

### Position List
- Position cards with details
- Status badges (Open/Draft)
- Position health indicators
- Match scores
- Days open tracking
- Action buttons

## Design System

### Colors
- Primary Blue: `#0D6D9E` (ukg-blue)
- Primary Green: `#13A85A` (ukg-green)
- Dark: `#0F3528` (ukg-dark)
- Light: `#F5F7FA` (ukg-light)

### Typography
- Font: Inter (system fallback)
- Font weights: 400, 500, 600, 700

## Based on Figma Design

This implementation is based on the UKG / SKO Figma file:
- File Key: `XLxTZhPlWRx8mVJBlVIYxy`
- Canvas: Knowledge Worker
- Target Node: 5272:276328

## License

MIT
