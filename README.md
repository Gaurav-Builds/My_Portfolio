<div align="center">

# 🎬 BUILDSWITHGAURAV — Interactive 3D & Classic Portfolio

**A Netflix-inspired, scroll-driven 3D WebGL cinema journey paired with an instant `Ctrl+F` searchable Classic 2D view — built for Gaurav Kumar.**

[![Live Portfolio](https://img.shields.io/badge/Live%20Demo-buildswithgaurav.vercel.app-E50914?style=for-the-badge&logo=vercel&logoColor=white)](https://buildswithgaurav.vercel.app)
[![React](https://img.shields.io/badge/React-18.3-141418?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-141418?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-141418?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)

**[🌐 Explore Live Site](https://buildswithgaurav.vercel.app)** · **[📄 Download Resume PDF](https://buildswithgaurav.vercel.app/Gaurav_Kumar_Resume.pdf)** · **[💼 LinkedIn](https://www.linkedin.com/in/gaurav-kumar-2688771b3)**

</div>

---

## ✨ Overview

**BUILDSWITHGAURAV** reimagines a developer portfolio as a **crimson-and-obsidian 3D streaming experience**. Scrolling propels the camera through six architectural 3D stages — starting from a glowing three-portrait gateway, flying past a widescreen hero billboard and an alternating cinema tunnel of engineering case studies, orbiting a 10-monolith tech stack amphitheater, inspecting an interactive resume vault, and arriving at a season finale contact portal.

For accessibility, speed, and recruiter convenience, the site also ships a **Classic 2D View** that activates on toggle or automatically whenever `prefers-reduced-motion` is enabled or WebGL is unavailable.

---

## 🧭 Six-Chapter 3D Journey

| Chapter | Range | 3D Stage & Experience | Key Component |
| :--- | :---: | :--- | :--- |
| **01 · Intro** | `0% – 12%` | **3D Portrait Triptych Gateway** — Three red-and-black WebP portrait frames framed by counter-rotating crimson rings, persona filter chips, and primary CTAs | [NetflixGateway.jsx](src/components/three/NetflixGateway.jsx) |
| **02 · Feature** | `12% – 26%` | **Hero Billboard** — Widescreen procedural billboard spotlighting tailored role pitch, Top Pick shortcut, and quick resume/email actions | [HeroBillboard3D.jsx](src/components/three/HeroBillboard3D.jsx) |
| **03 · Projects** | `26% – 61%` | **3D Cinema Tunnel** — Six alternating left/right cinema screens rendering live system architecture flowcharts on high-DPI canvas textures | [CinemaTunnel.jsx](src/components/three/CinemaTunnel.jsx) |
| **04 · Top 10** | `61% – 75%` | **Tech Stack Amphitheater** — Interactive orbital ring of 10 ranked engineering monoliths around a pulsing crimson core | [Top10Stage3D.jsx](src/components/three/Top10Stage3D.jsx) |
| **05 · Resume** | `75% – 91%` | **3D Resume Vault & Dossier** — Click-to-download floating CV monolith paired with a tabbed Experience, Skills, and Projects HUD | [ResumeStage3D.jsx](src/components/three/ResumeStage3D.jsx) |
| **06 · Contact** | `91% – 100%` | **Season Finale Portal** — Career timeline highlights, social icon bar, email copy button, and direct email compose card | [FinaleStage3D.jsx](src/components/three/FinaleStage3D.jsx) |

---

## 🚀 Key Capabilities

* **Dual Rendering Modes (`3D Mode` ↔ `Classic View`)**
  Switch anytime from the navbar or intro HUD. `ClassicView` provides a fast, structured, `Ctrl+F`-searchable page while sharing the same persona ordering, watchlist state, and modals.
* **Functional "Who's Watching?" Persona Selector**
  Choosing **Recruiter**, **Cloud & DevOps**, **Data & AI**, or **Tech Lead** dynamically reorders project episodes, updates the billboard pitch, and highlights matching Top 10 skills.
* **Adaptive Desktop, Tablet & Mobile Responsiveness**
  [CameraRig.jsx](src/components/three/CameraRig.jsx) and 3D stages dynamically adapt camera FOV (`50` desktop / `58` tablet / `68` phone), offsets, and scale based on viewport aspect ratio, while [index.css](src/styles/index.css) collapses desktop links into a clean mobile navigation drawer (`<= 960px`).
* **Cinema Controls & Persistent Watchlist**
  * **Auto-Scroll Cinema Tour (`Play` / `Pause`)** — Smoothly cruises through the 3D tunnel and pauses automatically on manual wheel/touch input.
  * **Opt-In Web Audio Chimes (`sound.js`)** — Muted by default to respect browser UX; toggles subtle synthesized cinema stingers and UI clicks.
  * **My Watchlist (`localStorage`)** — Bookmark (`+`) and rate (`ThumbsUp`) projects across sessions via [MyListDrawer.jsx](src/components/ui/MyListDrawer.jsx).
* **Zero-Backend Reliable Contact Flow**
  [ContactFormCard.jsx](src/components/ui/ContactFormCard.jsx) supports an optional JSON POST endpoint (`contactEndpoint`) and seamlessly falls back to opening a pre-filled `mailto:` draft with one-click clipboard copy so inquiries are never dropped.
* **60–120fps Scroll Synchronization**
  [Lenis](https://lenis.darkroom.engineering/) smooth scrolling writes directly to a mutable `scrollState` object read inside React Three Fiber's `useFrame` loop, preventing unnecessary React re-renders during 3D camera flight.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Framework** | React `18.3` | Component architecture, HUD overlays, Classic 2D view, modals |
| **3D Engine** | Three.js `0.169`, `@react-three/fiber` `8.17`, `@react-three/drei` `9.114` | WebGL cinema tunnel, procedural canvas textures, lighting, stars & sparkles |
| **Motion & Scroll** | Lenis `1.1`, GSAP `3.12` | Silky scroll smoothing and chapter/camera damping |
| **Icons & Styling** | `lucide-react` `0.460`, Custom CSS + CSS Grid/Media Queries | Responsive Netflix-inspired glassmorphism HUD & mobile drawer |
| **Build & Hosting** | Vite `6.0`, Vercel | Fast ESM bundling, WebP static assets, production hosting |

---

## 📂 Featured Engineering Projects Showcased

| Episode | Project | Stack Highlights |
| :---: | :--- | :--- |
| **EP 01** | **Production Node.js CI/CD** | Docker, Nginx reverse proxy, GitHub Actions, Node.js |
| **EP 02** | **AWS Cloud Deployment** | AWS EC2, Amazon S3, Linux SSH deployment scripts |
| **EP 03** | **MERN Code Compiler** | MongoDB, Express.js, React.js, Node.js, REST APIs |
| **EP 04** | **J.A.R.V.I.S AI Assistant** | Python, Prompt Engineering, Voice Intent Parsing, Automation |
| **EP 05** | **Gaurav Shopping Mart** | Responsive HTML5, CSS3, Vanilla JS dynamic cart state |
| **EP 06** | **Arduino & GSM IoT Suite** | Arduino MCU, Android Bluetooth controller, GSM SMS fault alerts |

---

## 🗂️ Repository Structure

```text
My_Portfolio/
├── public/
│   ├── images/
│   │   ├── gaurav-black-suit-red.webp   # Center hero portrait (red/black studio grade)
│   │   ├── gaurav-blazer-red.webp       # Right gateway & resume dossier portrait
│   │   └── gaurav-stage-red.webp        # Left gateway & Parul University speaking photo
│   ├── favicon.svg                      # Crimson "G" SVG emblem
│   └── Gaurav_Kumar_Resume.pdf          # Direct downloadable resume PDF
├── src/
│   ├── components/
│   │   ├── three/
│   │   │   ├── CameraRig.jsx            # Waypoint spline & responsive aspect-ratio FOV/framing
│   │   │   ├── CinemaTunnel.jsx         # 6 interactive alternating 3D episode screens
│   │   │   ├── FinaleStage3D.jsx        # Crimson horizon torus portal & light pillars
│   │   │   ├── HeroBillboard3D.jsx      # Widescreen 3D hero showcase screen
│   │   │   ├── NetflixGateway.jsx       # 3-portrait WebP intro gallery & rotating rings
│   │   │   ├── PortfolioCanvas.jsx      # R3F Canvas, lighting, WebGL ErrorBoundary & context loss handler
│   │   │   ├── ResumeStage3D.jsx        # Clickable floating 3D CV monolith
│   │   │   ├── ScrollState.js           # Zero-rerender shared scroll & chapter state
│   │   │   └── Top10Stage3D.jsx         # 10 orbiting skill monoliths around pulsing core
│   │   └── ui/
│   │       ├── ChapterScrubber.jsx      # Bottom chapter progress pill & scrubber
│   │       ├── ClassicView.jsx          # Accessible 2D layout with Ctrl+F search support
│   │       ├── ContactFormCard.jsx      # Direct email compose + clipboard fallback card
│   │       ├── MyListDrawer.jsx         # Saved project watchlist modal drawer
│   │       ├── Navbar.jsx               # Fixed top bar, view toggle, & mobile menu drawer
│   │       ├── ProjectModal.jsx         # Detailed architecture flow & repository modal
│   │       └── ScrollOverlay.jsx        # 6-act 3D HUD overlay & tabbed Resume Dossier
│   ├── data/
│   │   └── portfolioData.js             # Central data store (bio, personas, projects, skills, resume)
│   ├── styles/
│   │   └── index.css                    # Custom dark cinema theme & responsive breakpoints
│   ├── utils/
│   │   ├── proceduralTextures.js        # HTML5 Canvas generators for 3D billboard/project/CV textures
│   │   └── sound.js                     # Opt-in Web Audio API UI/intro chime synthesizer
│   ├── App.jsx                          # Root controller, Lenis loop & view mode state
│   └── main.jsx                         # React entry point
├── index.html                           # SEO, Open Graph & Twitter preview metadata
├── package.json
├── vercel.json                          # Vercel Vite build configuration
└── vite.config.js
```

---

## 💻 Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/Gaurav-Builds/My_Portfolio.git
cd My_Portfolio

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

### Build & Preview Production Bundle

```bash
npm run build
npm run preview
```

---

## ✏️ Customization

All portfolio content lives in a single file: [`src/data/portfolioData.js`](src/data/portfolioData.js).  
Update `profile`, `viewerProfiles`, `socials`, `projects`, `topSkills`, `resume`, and `timeline`, and drop replacement assets into [`public/images/`](public/images/) or [`public/Gaurav_Kumar_Resume.pdf`](public/Gaurav_Kumar_Resume.pdf).

---

## 👤 Author & Connect

**Gaurav Kumar** — Junior Developer @ Neptune Technolab Pvt Ltd · B.Tech Computer Engineering (Parul University, 2022–2026)

* **Portfolio:** [https://buildswithgaurav.vercel.app](https://buildswithgaurav.vercel.app)
* **GitHub:** [@Gaurav-Builds](https://github.com/Gaurav-Builds)
* **LinkedIn:** [gaurav-kumar-2688771b3](https://www.linkedin.com/in/gaurav-kumar-2688771b3)
* **X / Twitter:** [@gauravkumaerz7](https://x.com/gauravkumaerz7?s=11)
* **Email:** `gaurav.connect2003@gmail.com`
