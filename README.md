# Skilledcampus – Campus Freelancing Platform

> **"Find skills. Share talent. Build together."**

Skilledcampus is a complete, interactive, responsive frontend prototype designed for college campuses. It seamlessly connects student freelancers (web developers, graphic designers, video editors, content writers, photographers, etc.) with student clubs, event organizers, hackathon teams, and campus startups that need those skills.

---

## 🚀 Live Demo & Quick Setup

This application is **frontend-only** and runs locally out of the box with zero build steps or package managers.

### Option 1: Direct File Open
1. Open the project folder `Skilled campus`.
2. Double-click `index.html` to open it in Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari.

### Option 2: VS Code Live Server
1. Open the folder in **VS Code**.
2. Right-click `index.html` and click **"Open with Live Server"**.
3. The platform will launch at `http://127.0.0.1:5500/index.html`.

---

## 🎨 Design System & Color Palette

- **Primary:** `#8B7CF6` (Lavender)
- **Background:** `#FAF8F4` (Warm Cream)
- **Accent:** `#FFBFA3` (Soft Peach)
- **Success:** `#DDF3E4` (Mint Green)
- **Text:** `#25243A` (Deep Navy)
- **Card Background:** `#FFFFFF`

---

## 📂 Project Architecture

```
Skilled campus/
│
├── index.html                       # Landing page with hero, categories, stats & previews
├── README.md                        # Documentation & setup guide
│
├── pages/
│   ├── login.html                   # Student login with 1-click demo accounts
│   ├── register.html                # Student registration with validation
│   ├── dashboard.html               # Personalized student dashboard
│   ├── browse-gigs.html             # Gig marketplace with search & multi-filters
│   ├── browse-freelancers.html      # Freelancer discovery & search
│   ├── freelancer-profile.html      # Student profile & editable portfolio
│   ├── gig-details.html             # Gig details & application modal
│   ├── post-gig.html                # Gig posting form with validation
│   ├── my-applications.html         # Sent & received proposal tracker
│   ├── my-projects.html             # Milestone tracker, submission & approvals
│   ├── messages.html                # Chat interface with conversation threads
│   ├── notifications.html           # In-app notification center
│   ├── portfolio.html               # Campus-wide student portfolio showcase
│   ├── reviews.html                 # Completed project reviews & ratings
│   └── settings.html                # Account preferences & demo data reset
│
├── CSS/
│   ├── style.css                    # Design system variables, resets & nav/footer
│   ├── components.css               # Cards, badges, buttons, modals & forms
│   ├── auth.css                     # Auth forms & login layouts
│   ├── dashboard.css                # Dashboard grids & chat layouts
│   └── responsive.css               # Tablet and mobile responsiveness
│
└── JS/
    ├── storage.js                   # LocalStorage CRUD wrapper
    ├── validation.js                # Input and form validation helpers
    ├── database.js                  # Demo data seed generator (Students, Gigs, etc.)
    ├── auth.js                      # Simulated authentication state & session guards
    ├── users.js                     # User profile, skills & portfolio methods
    ├── gigs.js                      # Gig posting, bookmarks & category handlers
    ├── applications.js              # Application submissions, accept/reject logic
    ├── projects.js                  # Project milestone tracking & deliverable submissions
    ├── reviews.js                   # Review calculations & ratings
    ├── messages.js                  # Chat threads & message storage
    ├── notifications.js             # Notification trigger & read state system
    ├── search.js                    # Search and filter algorithms
    └── main.js                      # Dynamic navbar, footers, toast alerts & common UI
```

---

## ✨ Implemented Features

1. **Authentication & Session Simulation:**
   - Registration with email check, password confirmation, college/course details, and skills.
   - Login with instant **1-Click Autofill Demo Accounts** (e.g. *Arjun Mehta*, *Priya Sharma*, *Siddharth Patel*).
   - Session persistence using `sc_current_user` in `localStorage`.
   - Clear disclosure of local simulation.

2. **Personalized Dashboard:**
   - Welcome greeting with college & year details.
   - Dynamic profile completion calculation (0–100%).
   - Real-time stat counters: Available Gigs, My Applications, Active Projects, and Demo Earnings.
   - Skill-matched recommended gigs.
   - Activity stream and trending campus skills.

3. **Gig Marketplace (`browse-gigs.html` & `gig-details.html`):**
   - 12+ pre-seeded realistic campus freelance gigs across 10 categories.
   - Multi-field search (keywords, titles, required skills).
   - Category filtering (Web Dev, UI/UX, Video Editing, Poster Design, etc.).
   - Budget and deadline filters.
   - 1-click **Save / Bookmark Gig** functionality.
   - Full gig detail view with client profile link and applicant counter.

4. **Gig Posting & Proposal Application (`post-gig.html`):**
   - Form validation ensuring future deadline, positive budget, and required fields.
   - Direct integration into `localStorage` database with instant marketplace updates.
   - Duplicate proposal prevention for the same student on a single gig.
   - Automatic notification sent to the gig owner upon submission.

5. **Application Management (`my-applications.html`):**
   - Dual-tab view: *Sent Proposals* (as a freelancer) and *Received Proposals* (as a client).
   - Proposal status tracking: `Pending`, `Accepted`, `Rejected`, and `Withdrawn`.
   - Accepting an application **automatically spins up an active Project workspace**!

6. **Project Management & Deliverable Workflow (`my-projects.html`):**
   - Progress bar tracking (`Not Started`, `In Progress`, `Submitted`, `Revision Requested`, `Completed`).
   - Freelancer milestone percentage updates and deliverable link submission.
   - Client revision requests with detailed modification notes.
   - Client completion approval which unlocks the **Rate & Review** modal.
   - Overdue deadline warning badges.

7. **Ratings & Review System (`reviews.html`):**
   - 1 to 5-star ratings with written feedback.
   - Only completed projects can be reviewed (duplicate reviews prevented).
   - Average ratings recalculated and displayed on student profiles.

8. **In-App Messaging (`messages.html`):**
   - Interactive chat interface with conversation threads.
   - Message timestamps, unread indicators, and chat persistence across page refreshes.
   - Auto-reply simulation for testing chat dynamics.

9. **Notification Center (`notifications.html`):**
   - Alerts for accepted applications, new proposals, project updates, reviews, and messages.
   - Unread badge counter in the top navbar.
   - Mark as read, mark all, and clear actions.

10. **Student Freelancer Directory & Profile Showcase:**
    - 8 realistic student profiles with skills, availability status, hourly rates, and bios.
    - Editable profile modal with live skill additions/deletions.
    - Portfolio showcase (`portfolio.html`) showing campus projects with external links.

11. **Platform Settings & 1-Click User Switching (`settings.html`):**
    - Seamlessly switch between different demo student accounts (e.g., test as Arjun, then switch to Siddharth to review applications).
    - Campus dispute resolution report form.
    - One-click **"Reset Database to Fresh Demo State"** button.

---

## 🧪 Verified User Journeys

- **Journey 1:** Register → Login → Edit Profile → Add Skills → View Dashboard.
- **Journey 2:** Login → Browse Gigs → Filter by Category / Budget → Open Details → Apply for Gig → Track Status in My Applications.
- **Journey 3:** Login as Gig Owner → Post Gig → View Received Applications → Accept Applicant → Project workspace created automatically.
- **Journey 4:** Open Project → Update Milestone % → Submit Deliverable Link → Client confirms completion.
- **Journey 5:** Complete Project → Client submits 5-star review → Check updated rating on Freelancer Profile.
- **Journey 6:** Open Messages → Send chat message → Verify persistence upon page refresh.
- **Journey 7:** Bookmark Gig → Filter by Bookmarks → Unsave Bookmark.
- **Journey 8:** Open Notifications → Mark as read → Watch unread navbar badge decrease.

---

## ⚠️ Frontend-Only Prototype Limitations

- **Storage Boundary:** All data is stored in the browser's `localStorage`. Data is persistent across browser refreshes on the same device and browser profile, but is not synced between different computers or incognito sessions.
- **Simulated Authentication:** Authentication is handled client-side for demonstration purposes; passwords are not hashed on a remote server.
- **Simulated Communications:** Chat messages and notifications are stored locally. Simulated peers automatically reply to test the workflow.
- **No Backend / Payment Gateway:** Payment transactions and earnings are demo values representing campus cash or UPI transfers.

---

## 📜 Academic Project Declaration

Developed as an interactive, fully compliant frontend prototype for college coursework using purely standard HTML5, CSS3, and modern Vanilla JavaScript.
