# Sai Sanath Kumar — Personal Portfolio

> **AI & Software Engineer** | Modern, Responsive, Theme-Driven & Future-Proof

---

## 1. Project Directory Structure

```
f:/portfolio/
├── index.html                  # Single active HTML entry point
├── README.md                   # Project documentation & content update guide
├── css/
│   └── style.css               # Design system, CSS tokens, themes (Light, Dark, Both), responsive breakpoints
├── js/
│   ├── data.js                 # Centralized content registry (Single Source of Truth for all data)
│   └── app.js                  # Modular application engine (ThemeManager, Nav, Renderers, Animations)
└── assets/
    ├── images/
    │   └── profile.jpg         # Profile photography
    ├── icons/
    │   └── favicon.svg         # SSK geometric monogram favicon
    └── documents/
        └── resume.pdf          # Official resume document
```

---

## 2. Theme System

The website features three modes via the header theme selector:

1. **☀ Light**:
   - Clean bright blue/cyan surfaces, readable dark navy text (`#071426`), frosted glass panels, and soft contrast borders.
2. **☾ Dark**:
   - Rich deep navy environment (`#071426`, `#0B1D3A`, `#102A56`) with `#00D9FF` cyan and electric blue accents.
3. **◐ Both** (Default):
   - Smooth animated flowing blue/navy/cyan wave gradient inspired by FinTrack (`#071426`, `#0B1D3A`, `#0284C7`, `#071426` with `10s ease infinite` loop).

*Theme persistence is managed via `localStorage` with zero Flash of Unstyled Content (FOUC).*

---

## 3. How to Update Content (Zero HTML Editing Required)

All content is managed in [`js/data.js`](file:///f:/portfolio/js/data.js).

### A. Add a New Project
In `portfolioData.projects`, add:
```javascript
{
  title: "Next-Gen AI Platform",
  category: "AI", // "AI", "Games", or "Web"
  icon: "fas fa-brain",
  image: "",
  description: "Description of your project...",
  problemSolved: "The core challenge this solves...",
  technologies: ["Python", "PyTorch", "FastAPI"],
  features: ["Feature 1", "Feature 2"],
  role: "Lead Architect",
  challenge: "Low-latency inference optimization",
  github: "https://github.com/SaiSanathKumar-P/repo",
  liveDemo: "https://demo.vercel.app",
  featured: true
}
```

### B. Add a New Certification
In `portfolioData.certifications`, add:
```javascript
{
  title: "AWS Certified Cloud Practitioner",
  issuer: "Amazon Web Services",
  year: "2026",
  category: "Cloud",
  credentialUrl: "https://aws.amazon.com/verify/...",
  credentialId: "",
  icon: "fas fa-cloud",
  verified: true
}
```

### C. Add a New Skill
In `portfolioData.skills`, add the skill name string:
```javascript
skills: {
  languages: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript", "SQL", "Rust"],
  devTools: ["VS Code", "PyCharm", "Unity Hub", "Git/GitHub", "Ubuntu", "Docker"],
  aiCore: ["DeepSeek API", "Speech Recognition", "Wake Word", "LLM Pipelines", "TensorFlow"],
  softSkills: ["Problem Solving", "Leadership", "Innovation Thinking"]
}
```

### D. Add an Insight / Article
In `portfolioData.insights`, add:
```javascript
{
  title: "Low-Latency Voice Pipelines with LLMs",
  description: "Techniques for streaming voice tokens under 200ms round-trip.",
  category: "AI Architecture",
  icon: "fas fa-microphone-lines",
  url: "https://medium.com/..."
}
```

### E. Update Contact / Resume / Hero Name Video
- **Resume**: Place the new PDF into `assets/documents/resume.pdf` (or adjust `portfolioData.resumeUrl`).
- **Contact**: Update `portfolioData.contact`, `portfolioData.socialLinks`, or set `portfolioData.contactFormEndpoint` in `js/data.js` to enable direct POST form submission.
- **Hero Name Video**: Place an optimized MP4 clip at `assets/videos/hero-name.mp4` (or update `portfolioData.profile.heroVideoUrl`). When absent, the procedural kinetic canvas renders automatically inside **SAI SANATH KUMAR**.
