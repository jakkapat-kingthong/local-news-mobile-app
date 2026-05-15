<div align="center">

# 📰 LocalNews — Hyperlocal News Mobile App

**A mobile-first React web app delivering real-time local news, emergency alerts, and personalized feeds by city.**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-latest-000000?style=flat-square)](https://ui.shadcn.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=flat-square&logo=vercel)](https://local-new-mobile-app.vercel.app)

[Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [Project Structure](#-project-structure) · [Roadmap](#-roadmap)

</div>

---

## 📖 Overview

**LocalNews** is a mobile-first progressive web app that aggregates hyperlocal news articles by city and category. Users receive curated daily summaries, configure emergency alert subscriptions by location, save bookmarked articles, and listen to article audio playback — all within a clean, card-based mobile UI.

> **Origin**: Designed in Figma (Make by Figma) and exported as a production-ready React codebase.

### Key Design Principles
- **Mobile-first**: Optimized for 375–430px viewport, responsive up to desktop
- **Offline-aware**: User session and saved articles persist via `localStorage`
- **Zero backend (MVP)**: Mock data + localStorage — ready to swap in a real API

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Email/password login with localStorage session persistence |
| 🗺️ **City Selector** | Switch between cities (San Francisco, Portland) with a live dropdown |
| 🏷️ **Category Filters** | Filter by Politics, Weather, Events, Traffic, Community, Transportation |
| 🚨 **Emergency Alerts** | Red sticky banner auto-triggered when subscribed city has an emergency article |
| 🔖 **Bookmarks** | Save/unsave articles, persisted across sessions |
| 🔊 **Audio Playback** | Simulated listen-to-article and daily summary audio controls |
| ✨ **Daily Summary Card** | AI-style summary with top 3 headlines and total article count |
| 📢 **Sponsored Ads** | Native-style ads injected every 3 articles in feed |
| 🔔 **Notification Settings** | Toggle Breaking, Daily Digest, and Weather alerts per account |
| 📍 **Alert Locations** | Add/remove cities for emergency alert subscriptions |
| 👤 **Account Page** | User profile, notification preferences, logout |

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|---|---|---|
| **UI Framework** | React | 18.3.1 |
| **Language** | TypeScript | 5.x |
| **Build Tool** | Vite | 6.3.5 |
| **Styling** | TailwindCSS | 4.1.12 |
| **Component Library** | shadcn/ui (Radix UI) | latest |
| **Icons** | Lucide React + MUI Icons | 0.487 / 7.3.5 |
| **Routing** | React Router | 7.13.0 |
| **Animation** | Motion (Framer Motion v12) | 12.23.24 |
| **Package Manager** | pnpm | ≥ 9.x |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.0.0 — [Download](https://nodejs.org/)
- **pnpm** ≥ 9.0.0

```bash
# Install pnpm if you don't have it
npm install -g pnpm
```

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/local-news-mobile-app.git
cd local-news-mobile-app

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

> **Login**: Enter any email + any password (mock auth — no real credentials required).

### Build for Production

```bash
pnpm build        # Outputs to /dist
pnpm preview      # Preview production build locally
```

---

## 📁 Project Structure

```
local-news-mobile-app/
├── index.html                    # Vite HTML entry point
├── vite.config.ts                # Vite + Tailwind + React plugin config
├── package.json
├── pnpm-workspace.yaml
│
├── src/
│   ├── main.tsx                  # React root mount
│   │
│   ├── app/
│   │   ├── App.tsx               # RouterProvider root
│   │   ├── routes.tsx            # Route definitions + auth guard
│   │   │
│   │   └── components/
│   │       ├── login-screen.tsx  # Auth page
│   │       ├── root-layout.tsx   # Bottom nav shell
│   │       ├── news-feed.tsx     # Main feed + emergency banner
│   │       ├── saved-articles.tsx# Bookmarked articles view
│   │       ├── account-info.tsx  # Profile + notification settings
│   │       │
│   │       ├── figma/
│   │       │   └── ImageWithFallback.tsx  # Image component with error fallback
│   │       │
│   │       └── ui/               # shadcn/ui primitives (40+ components)
│   │           ├── badge.tsx
│   │           ├── button.tsx
│   │           ├── card.tsx
│   │           └── ...
│   │
│   └── styles/
│       ├── tailwind.css          # Tailwind directives
│       ├── globals.css           # Global resets
│       ├── theme.css             # Design tokens
│       └── fonts.css             # Font imports
│
└── guidelines/
    └── Guidelines.md             # Figma Make design guidelines
```

---

## 🗺️ App Routes

| Route | Component | Access |
|---|---|---|
| `/login` | `LoginScreen` | Public |
| `/` | `NewsFeed` | Protected |
| `/saved` | `SavedArticles` | Protected |
| `/account` | `AccountInfo` | Protected |

Protected routes redirect unauthenticated users to `/login` via the `ProtectedRoute` wrapper.

---

## 🧩 Architecture Notes

### State Management
No external state library — all state is component-local React `useState` + `useEffect`, with `localStorage` as the persistence layer for:
- `newsapp_user` — authenticated user object
- `newsapp_saved_articles` — JSON array of saved article IDs
- `newsapp_alert_locations` — JSON array of subscribed city names

### Data Layer
Currently powered by **static mock data** (`mockNews`, `mockAds` arrays in `news-feed.tsx`). To connect a real backend, replace the mock arrays with an API call in the `useEffect` hook.

```ts
// Replace this:
const filteredNews = mockNews.filter(...)

// With:
const [articles, setArticles] = useState<NewsArticle[]>([])
useEffect(() => {
  fetch(`/api/news?city=${selectedCity}&category=${selectedCategory}`)
    .then(r => r.json())
    .then(setArticles)
}, [selectedCity, selectedCategory])
```

### Ad Injection
Ads are injected programmatically every 3 articles via `mixAdsWithNews()`. The ratio and source can be configured independently of news content.

---

## 📍 Supported Cities

Currently ships with mock data for:
- **San Francisco, CA** — 6 articles across 6 categories
- **Portland, OR** — 6 articles across 6 categories

New cities require adding articles to the `mockNews` array (or API integration).

---

## 🗓️ Roadmap

- [ ] Real news API integration (e.g., NewsAPI, GNews)
- [ ] Geolocation-based city auto-detection
- [ ] Push notifications via Web Push API
- [ ] Offline support with Service Worker + Cache API
- [ ] Dark mode (token system is already in place via `theme.css`)
- [ ] Article detail page with full content
- [ ] Real Text-to-Speech via Web Speech API

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature-name`
3. Commit with conventional commits: `git commit -m "feat: add geolocation support"`
4. Push and open a Pull Request

Please open an issue before submitting large changes.

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgements

- UI designed with **[Figma Make](https://www.figma.com/make/)**  
- Component primitives from **[shadcn/ui](https://ui.shadcn.com/)**  
- Icons from **[Lucide](https://lucide.dev/)** and **[MUI Icons](https://mui.com/material-ui/material-icons/)**  
- Stock images from **[Unsplash](https://unsplash.com/)**

---

<div align="center">
  Made with ❤️ by <a href="https://github.com/jakkapat-kingthong">Jakkapat Kingthong</a>
</div>
