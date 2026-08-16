# ?? Apex18 — NextGen Job Portal & Placement Preparation Hub

> **The all-in-one career launch platform for engineering placement students.**  
> Curated tech job listings, company hiring blueprints, DSA prep sheets, market analytics, and an AI-powered ATS resume optimizer — all in one dark-themed, React-powered web app.

---

## ?? Layout Snapshots

| Job Portal Dashboard | Market Insights | ATS Resume Optimizer |
|---|---|---|
| ![Job Portal](./screenshots/job-portal.png) | ![Market Insights](./screenshots/market-insights.png) | ![ATS Optimizer](./screenshots/ats-optimizer.png) |

| DSA Prep Sheet | Company Patterns | Preparation Hub |
|---|---|---|
| ![DSA Sheet](./screenshots/dsa-sheet.png) | ![Company Patterns](./screenshots/company-patterns.png) | ![Prep Hub](./screenshots/prep-hub.png) |

---

## ? Feature Modules

### ?? Job Portal (React 18)
- **Smart multi-filter search** — Filter by keyword, job type, location, and experience level using `useState` + `useMemo` hooks
- **Real-time Applied status** — "View Role & Apply" updates the card to "? Applied" and increments Applications Tracked counter in real-time
- **Saved Jobs bookmarking** — Star/unstar roles, persisted via `localStorage`
- **My Applications tracker** — Tabular dashboard with status badges
- **Keyboard spotlight search** — `Ctrl+K` searches Jobs, DSA Problems, and Company Guides simultaneously

### ?? Market Insights
- **Interactive SVG charts** — Toggle between smooth Line Chart and grouped Bar Chart (pure SVG, zero dependencies)
- **Tech stack series toggles** — Show/hide Python & AI/ML, Java, SQL & Big Data, React & Frontend
- **Insight cards** — Curated salary benchmarks and placement takeaways

### ?? ATS Resume Optimizer
- **Drag & Drop upload** — PDF, DOCX, DOC, TXT (up to 5 MB)
- **2-second scan simulation** — Radar spinner + step-by-step log + animated progress bar
- **Circular SVG score ring** — Animated ring displaying mock ATS Match Score (78–89%)
- **Section health bars** — Skills Match, Project Highlights, Education, ATS Readability
- **Advice cards** — Big Data keywords (Hadoop/Spark), Java Spring Boot, quantified metrics

### ? DSA Preparation Sheet
- **Topic-wise problem tracker** — Arrays, Linked Lists, Trees, DP, Graphs, Sliding Window, and more
- **In-browser code runner modal** — Starter code for Java, Python, C++, JavaScript
- **Revision & personal notes** — Mark for revision, save per-problem notes
- **Completion progress bar** — Visual solved-ratio per topic

### ?? Daily Streak & DSA Checklist (React Sidebar Component)
- **React State-Driven Sidebar** — Controlled by `isSidebarOpen` & `setIsSidebarOpen` state hooks
- **5 Trending array/loop problems** — Checking increments solved ratio and Fire Streak count
- **Red Cross Close Button** — `onClick={() => setIsSidebarOpen(false)}` handler immediately hides sidebar and expands dashboard view
- **Pulse animation** — ?? streak widget plays CSS pulse on each increment

### ?? Company Hiring Blueprints
- **10+ MNC profiles** — TCS, Infosys, Wipro, Cognizant, HCL, Accenture, Google, Microsoft, Amazon, Flipkart
- **Exam pattern breakdowns** — Section-wise syllabus, cutoffs, time limits
- **Round-by-round interview insights** — With sample questions

### ?? Preparation Hub
- **Aptitude, Technical CS, HR** — Formula cheatsheets, flashcards, STAR method
- **Timed quiz engine** — Category-wise MCQ with score tracking

---

## ??? Technology Stack

| Category | Technology |
|---|---|
| Core | Vanilla HTML5, CSS3, JavaScript (ES Modules) |
| UI Framework | React 18 via CDN / Vite UMD build (`window.React`) |
| State Management | React Hooks (`useState`, `useMemo`, `useEffect`) |
| Data Persistence | Browser `localStorage` (no backend) |
| Charts | Custom pure-SVG rendering (no recharts/d3) |
| Fonts | Google Fonts — Inter, Outfit, Fira Code |
| Design System | CSS Custom Properties, glassmorphism, dark/light themes |
| Animations | CSS `@keyframes`, transitions, SVG stroke-dashoffset |
| Module System | Native ES Modules (`type="module"`) |

---

## ?? Local Installation & Running

### Prerequisites
- Node.js 18+ or any modern browser (Chrome 90+, Firefox 88+, Edge 90+, Safari 15+)
- A local server (ES Modules require HTTP/HTTPS serving)

### Method 1 — Node.js Development Server

```bash
cd C:\Users\Sidha\.gemini\antigravity\scratch\job-prep-portal

# Install dependencies if node_modules is missing
npm install

# Start local dev server
npm run dev
# OR
npm start
```

### Method 2 — VS Code Live Server

```
1. Open the project folder in VS Code
2. Right-click index.html ? "Open with Live Server" (Alt+L, Alt+O)
```

---

## ?? Project File Structure

```
job-prep-portal/
+-- index.html               # App shell — navbar, stats bar
+-- package.json             # NPM dependencies & scripts (npm run dev / npm start)
+-- README.md                # Project documentation
¦
+-- css/
¦   +-- styles.css           # Design tokens, components, animations, theme
¦
+-- js/
    +-- app.js               # Router, theme, stats controller, global search
    +-- storage.js           # localStorage abstraction layer
    ¦
    +-- data/
    ¦   +-- jobsData.js      # 8+ realistic tech job listings
    ¦   +-- dsaSheetData.js  # DSA topics & problems with starter code
    ¦   +-- companiesData.js # 10 MNC hiring blueprints
    ¦   +-- prepNotesData.js # Notes, formula sheets, quiz questions
    ¦
    +-- components/
        +-- jobPortal.js     # React 18 — filters, hooks, SidebarDrawer, apply flow
        +-- marketInsights.js# SVG charts — line/bar toggle, stack series
        +-- atsChecker.js    # Drag/drop, scan animation, SVG score ring
        +-- dsaSheet.js      # Topic tracker, code runner, progress bars
        +-- companyGuides.js # Company grid + detail modal
        +-- prepNotes.js     # Prep categories, notes viewer, quiz engine
```

---

## ?? Design System — Color Tokens (Dark Theme)

| CSS Variable | Value | Usage |
|---|---|---|
| `--bg-primary` | `#0b0f19` | Page background |
| `--bg-card` | `rgba(17,24,39,0.75)` | Glassmorphism cards |
| `--accent-cyan` | `#00f2fe` | Primary CTAs, active states |
| `--accent-purple` | `#7c3aed` | Secondary accents |
| `--accent-emerald` | `#10b981` | Success / Applied states |
| `--accent-amber` | `#f59e0b` | Warnings, streak fire |
| `--gradient-primary` | cyan ? blue | Buttons, hero headings |

---

## ?? Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl+K` / `?K` | Open global spotlight search |
| `Esc` | Close any open modal |

---

## ?? Data & Privacy

All user data — saved jobs, applications, DSA progress, quiz scores, streak — is stored exclusively in the **browser's localStorage**. No data is ever sent to a server.

---

## ?? Deployment Options

Since this is a zero-backend static app, deploy anywhere:

- **GitHub Pages** — Push to `main`, enable Pages in repo settings ? instant URL
- **Netlify** — Drag & drop the project folder at [app.netlify.com/drop](https://app.netlify.com/drop)
- **Vercel** — `npx vercel --prod` from the project directory
- **Firebase Hosting** — `firebase init hosting && firebase deploy`

---

## ?? Roadmap

- [ ] Backend REST API (Node.js/Express + MongoDB) to replace mock data
- [ ] Firebase Auth for persistent cross-device user profiles
- [ ] Real ATS parsing with PDF.js for actual resume text extraction
- [ ] PWA manifest + service worker for offline support
- [ ] Judge0 API integration for real code execution
- [ ] Web Push notifications for job deadline reminders

---

## ????? About

**Apex18** — Built for placement-ready engineering students.

*Last updated: August 2026*
