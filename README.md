# SOT — Premium UI Animation Components

A high-performance, polished collection of **State-of-the-Art (SOT)** UI components designed with **React 19**, **Framer Motion**, and **GSAP**. This library focuses on buttery-smooth transitions, grid-based layouts, and advanced scroll interactions.

---

## ⚡ Core Features

- **Grid Transitions**: Advanced layout transitions including Vertical, Horizontal, Center-pivoted, and Parallax effects.
- **Smooth Interaction Ecosystem**: Integrated with **Lenis** and **Locomotive Scroll** for professional-grade inertial scrolling.
- **Micro-Animations**: Custom burger menus, animated navigation systems, and interactive portfolio components.
- **Page Transitions**: Seamless route orchestration using `AnimatePresence` for immersive SPA experiences.
- **Next-Gen Styling**: Built with **Tailwind CSS v4** for performance-first, modern CSS workflows.

## 🛠 Tech Stack (Scanned & Verified)

- **Framework**: [React 19](https://react.dev/) (Latest stable)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Animation Engines**:
  - [Motion](https://motion.dev/) (`motion/react`) for declarative UI animations.
  - [GSAP](https://gsap.com/) for complex timeline-based sequencing.
- **Scroll Libraries**: [Lenis](https://github.com/darkroomengineering/lenis) & [Locomotive Scroll](https://locomotivemtl.github.io/locomotive-scroll/).
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + [Clsx](https://github.com/lukeed/clsx) & [Tailwind Merge](https://github.com/dcastil/tailwind-merge).
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/).
- **Utilities**: [React Syntax Highlighter](https://github.com/react-syntax-highlighter/react-syntax-highlighter) for documentation previews.

## 📁 Project Architecture

```text
ui-animation-practise/
├── src/
│   ├── components/      # Reusable UI primitives (Buttons, Nav, Transitions)
│   ├── layout/          # Main application wrappers
│   ├── pages/
│   │   ├── grid_transition/ # Vertical, Horizontal, Parallax, Center grids
│   │   ├── nav/             # Advanced animated navigation
│   │   └── portfolio/       # Animated showcase page
│   ├── routes/          # Framer Motion-wrapped route definitions
│   └── index.css        # Tailwind v4 configuration
└── package.json         # Dependency manifest
```


## 📜 Configuration
- **Tailwind v4**: Managed via Modern CSS imports in `src/index.css`.
- **Routing**: Centralized in `src/routes/routes.jsx` with shared `PageTransition` wrappers.

Made for developers who care about the details. 🎬✨

---
Happy Coding! 🚀
