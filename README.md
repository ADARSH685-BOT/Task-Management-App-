<div align="center">

<img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/Vite-4-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
<img src="https://img.shields.io/badge/localStorage-Persistence-7c3aed?style=for-the-badge" />
<img src="https://img.shields.io/badge/No_Backend-Required-06b6d4?style=for-the-badge" />

# ✦ TaskFlow

### A sleek, dark-themed Task Management App built with React

*Stay organized. Stay ahead.*

</div>

---

## ✨ Overview

**TaskFlow** is a fully client-side task management application with a modern glassmorphism UI. Built with React functional components and hooks, it stores all data in `localStorage` — no backend, no sign-up, just pure productivity.

---

## 🖼️ UI Highlights

- 🌑 Deep dark background with radial gradient ambiance
- 🪟 Glassmorphism cards with frosted blur effects
- 💜 Vibrant purple (`#7c3aed`) + cyan (`#06b6d4`) accent palette
- 🔤 **Sora** for headings · **DM Sans** for body text
- 📱 Fully responsive — desktop to mobile

---

## 🚀 Features

### 📝 Task Management
- Add tasks with **title**, **description**, **priority**, **due date**, and **category**
- Inline **checkbox** to mark tasks complete — with strikethrough animation
- **Edit** any task via a smooth modal overlay
- **Delete** with scale-out animation + **Undo** toast

### 📊 Stats Dashboard
| Stat | Description |
|------|-------------|
| 📋 Total | All tasks created |
| ✅ Completed | Tasks marked done |
| ⏳ Pending | Tasks still active |
| 🔥 Overdue | Past due, not completed |

### 🔍 Filter & Search
- Live search by title or description
- Status filter: **All / Active / Completed**
- Filter by **Priority** (Low / Medium / High)
- Filter by **Category** (Work / Personal / Study / Health / Other)

### 🎨 Priority Badges
| Priority | Color |
|----------|-------|
| 🔴 High | Red |
| 🟡 Medium | Amber |
| 🟢 Low | Green |

### 💾 Persistence
All tasks are saved to `localStorage` and survive page refreshes automatically.

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Header.jsx        # App branding + current date
│   ├── StatsBar.jsx      # 4 stat cards dashboard
│   ├── TaskInput.jsx     # Expandable add-task form
│   ├── FilterBar.jsx     # Search + filter controls
│   ├── TaskList.jsx      # Filtered & sorted task grid
│   ├── TaskCard.jsx      # Individual task card
│   ├── EditModal.jsx     # Edit task modal
│   └── EmptyState.jsx    # Empty state illustration
├── hooks/
│   └── useTasks.js       # All task logic + localStorage
├── utils/
│   └── helpers.js        # Date formatting, sorting, constants
├── App.jsx
├── main.jsx
└── index.css             # Global styles, CSS variables, animations
```

---

## ⚡ Getting Started

### Prerequisites
- Node.js `v16+`
- npm or yarn

### Install & Run

```bash
# Clone the repo
git clone https://github.com/ADARSH685-BOT/Task-Management-App-.git
cd taskflow/task-manager

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output goes to `dist/` — ready to deploy on Vercel, Netlify, or any static host.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| [React 18](https://react.dev) | UI framework |
| [Vite 4](https://vitejs.dev) | Build tool & dev server |
| CSS Modules / Plain CSS | Scoped component styles |
| localStorage API | Client-side persistence |
| Google Fonts | Sora + DM Sans typography |

---

## 🎬 Animations

- **Fade + slide up** on task card entrance
- **Scale-out** on task deletion
- **Strikethrough + opacity fade** on task completion
- **Hover lift** effect on all cards
- **Toast slide-in/out** for notifications

---

## 📄 License

MIT © 2026 — free to use, modify, and distribute.

---

<div align="center">

Made with 💜 using React + Vite

</div>
