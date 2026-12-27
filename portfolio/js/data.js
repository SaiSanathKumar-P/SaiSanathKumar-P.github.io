/**
 * ==========================================================================
 * SAI SANATH KUMAR — MASTER PORTFOLIO DATA REGISTRY (js/data.js)
 * ==========================================================================
 * 
 * HOW TO UPDATE THIS PORTFOLIO:
 * --------------------------------------------------------------------------
 * 1. ADD / EDIT A PROJECT:
 *    Add an object into `portfolioData.projects`. The project card and category
 *    filter will automatically render without modifying index.html.
 * 
 * 2. ADD / EDIT A CERTIFICATION:
 *    Add an object into `portfolioData.certifications`. If `credentialUrl` is provided,
 *    an interactive verification button is rendered automatically.
 * 
 * 3. ADD / EDIT A TECHNICAL SKILL:
 *    Add strings to `portfolioData.skills.languages`, `devTools`, `aiCore`, or `softSkills`.
 * 
 * 4. ADD / EDIT AN INSIGHT / BLOG POST:
 *    Add an object into `portfolioData.insights`.
 * 
 * 5. UPDATE CONTACT & SOCIAL LINKS:
 *    Update `portfolioData.contact` or `portfolioData.socialLinks`.
 * 
 * 6. UPDATE RESUME:
 *    Place the new PDF in `assets/documents/resume.pdf` and update `portfolioData.resumeUrl`.
 * ==========================================================================
 */

const portfolioData = {
  // Personal & Brand Identity
  profile: {
    name: "Sai Sanath Kumar",
    shortName: "Sai Sanath",
    monogram: "SSK",
    brandDescriptor: "AI • SOFTWARE • SYSTEMS",
    headlinePrefix: "HI I'M",
    headlineTitle: "SAI SANATH KUMAR",
    tagline: "Building Intelligent AI Assistants, Smart Full-Stack Platforms, Futuristic Game Systems, and Next-Generation Solutions.",
    roles: [
      "AI Systems Builder",
      "Software Developer",
      "Full-Stack Engineer",
      "Intelligent Automation Enthusiast",
      "Game Development Enthusiast"
    ],
    avatarImage: "assets/images/profile.png",
    // Optional local MP4 clip for the hero name mask (e.g. "assets/videos/hero-name.mp4").
    // Leave empty to use the built-in procedural kinetic cinema canvas without 404 requests.
    heroVideoUrl: "",
    statusText: "Amrita CSE • AI & Systems Engineering",
    aboutBio1: "I'm **Sai Sanath Kumar**, a B.Tech CSE student at **Amrita School of Computing** driven by **Artificial Intelligence, Voice Ecosystems, Full Stack Web Architecture, and real-world automation.** I merge software intelligence with futuristic interfaces to solve genuine problems.",
    aboutBio2: "My work blends **DeepSeek API, wake-word assistants, battle-royale game architecture, and futuristic intelligent systems.** I don't just code — I engineer next-gen experiences.",
    motto: "Building the bridge between sci-fi and deployable intelligent systems."
  },

  // Verified Statistics
  stats: [
    { value: 12, label: "Projects Completed", icon: "fas fa-folder-open" },
    { value: 18, label: "Technologies Mastered", icon: "fas fa-layer-group" },
    { value: 1500, label: "+ Coding Hours", icon: "fas fa-code" },
    { value: 6, label: "Certifications", icon: "fas fa-award" }
  ],

  // Technical Arsenal (Skills)
  skills: {
    languages: [
      "Python",
      "C",
      "C++",
      "Java",
      "JavaScript",
      "TypeScript",
      "SQL"
    ],
    devTools: [
      "PyCharm",
      "VS Code",
      "Unity Hub",
      "Git/GitHub",
      "Ubuntu",
      "Linux Terminal"
    ],
    aiCore: [
      "DeepSeek API",
      "Speech Recognition",
      "Wake Word Detection",
      "GUI / Tkinter",
      "Unity 3D",
      "Automation",
      "LLM Streaming Pipelines",
      "ML Basics"
    ],
    softSkills: [
      "Problem Solving",
      "Leadership",
      "Innovation Thinking",
      "Technical Presentation",
      "Team Collaboration"
    ]
  },

  // Signature Builds (Projects) - Real verified projects only
  projects: [
    {
      title: "JARVIS AI Assistant",
      category: "AI",
      icon: "fas fa-microphone-alt",
      image: "",
      description: "Voice-controlled assistant with wake word, real-time weather, news, DeepSeek API integration, and system automation.",
      problemSolved: "Daily productivity + intelligent hands-free assistance",
      technologies: ["DeepSeek API", "SpeechRecog", "Python", "Tkinter"],
      features: ["Wake-word activation", "Custom GUI", "Weather/News feeds", "Google Automation"],
      role: "Solo Developer",
      challenge: "Low-latency voice processing on dual OS",
      github: "https://github.com/SaiSanathKumar-P",
      liveDemo: "",
      featured: true
    },
    {
      title: "Vss AI Assistant",
      category: "AI",
      icon: "fas fa-robot",
      image: "",
      description: "Advanced futuristic AI with voice+text, 3D interface concept, multi-language, and smart automation.",
      problemSolved: "Intelligent task automation & cross-platform interaction",
      technologies: ["DeepSeek", "NLP", "Python", "Qt3D"],
      features: ["3D UI Concept", "Multi-language processing", "Real-time query fusion"],
      role: "Lead AI Architect",
      challenge: "Seamless voice/text fusion without UI stutter",
      github: "https://github.com/SaiSanathKumar-P",
      liveDemo: "",
      featured: true
    },
    {
      title: "Student Expenses Management System",
      category: "Web",
      icon: "fas fa-wallet",
      image: "",
      description: "A smart expense tracking platform designed for students to manage daily spending, monthly budgets, savings, and financial planning with modern UI and analytics.",
      problemSolved: "Helping students control spending and improve personal financial management",
      technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      features: ["Expense Tracking", "Budget Planning", "Analytics Dashboard", "Theme Switching", "Monthly Reports"],
      role: "Frontend Developer & System Designer",
      challenge: "Creating responsive UI with real-time calculations and theme switching",
      github: "https://github.com/SaiSanathKumar-P/FinTracker/tree/main",
      liveDemo: "https://fintracker-student.vercel.app/",
      featured: true
    },
    {
      title: "Free Fire Style Unity Game",
      category: "Games",
      icon: "fas fa-crosshairs",
      image: "",
      description: "3D battle royale concept: movement physics, shooting mechanics, loot system, and survival multiplayer gameplay.",
      problemSolved: "High-performance battle royale mechanics optimization in mobile engines",
      technologies: ["Unity3D", "C#", "Photon"],
      features: ["Shooting mechanics", "Dynamic loot spawning", "Multi-terrain environment"],
      role: "Gameplay Engineer",
      challenge: "Smooth multiplayer network synchronization",
      github: "https://github.com/SaiSanathKumar-P",
      liveDemo: "",
      featured: false
    },
    {
      title: "Unique Kabaddi Game",
      category: "Games",
      icon: "fas fa-fist-raised",
      image: "",
      description: "Original gameplay concept, physics-based interactions, and strategic raid mechanics in 3D.",
      problemSolved: "Reinventing traditional sport with next-generation interactive mechanics",
      technologies: ["Unity", "Physics Engine", "Multiplayer"],
      features: ["Raid timer system", "Semi-realistic ragdoll physics", "Tactical AI defenders"],
      role: "Lead Designer",
      challenge: "Authentic sport rules representation in 3D game loop",
      github: "https://github.com/SaiSanathKumar-P",
      liveDemo: "",
      featured: false
    },
    {
      title: "Bookmrk Platform",
      category: "Web",
      icon: "fas fa-bookmark",
      image: "",
      description: "Intelligent reference management and semantic web clipping application with instant search.",
      problemSolved: "Information overload & disorganized research workflows",
      technologies: ["Next.js", "TypeScript", "React.js", "MongoDB"],
      features: ["Semantic search", "Auto-tagging", "Multi-device synchronization"],
      role: "Full Stack Developer",
      challenge: "Sub-50ms full-text search indexing",
      github: "https://github.com/SaiSanathKumar-P",
      liveDemo: "",
      featured: false
    }
  ],

  // Certifications & Recognition (Reusable Certificate Registry)
  certifications: [
    {
      id: "cert-python",
      title: "Python Certification",
      issuer: "Coursera",
      year: "2025",
      category: "Programming",
      credentialType: "Verified Credential",
      certificateUrl: "", // Add PDF/image path (e.g., "assets/documents/certificates/python.pdf") or link
      verificationUrl: "",
      icon: "fas fa-certificate",
      verified: true,
      skills: ["Python Core", "Data Structures", "Automation", "Backend Logic"]
    },
    {
      id: "cert-aiml",
      title: "AI/ML Certification",
      issuer: "DeepLearning.AI",
      year: "2024",
      category: "AI",
      credentialType: "Verified Credential",
      certificateUrl: "",
      verificationUrl: "",
      icon: "fas fa-brain",
      verified: true,
      skills: ["Neural Networks", "Deep Learning", "Speech Models", "LLM APIs"]
    },
    {
      id: "cert-unity",
      title: "Unity Development",
      issuer: "Unity Learn",
      year: "2025",
      category: "Gaming",
      credentialType: "Verified Credential",
      certificateUrl: "",
      verificationUrl: "",
      icon: "fas fa-gamepad",
      verified: true,
      skills: ["Unity 3D Engine", "C# Scripting", "Physics Simulations", "Multiplayer"]
    },
    {
      id: "cert-cloud",
      title: "Cloud Fundamentals",
      issuer: "AWS",
      year: "2024",
      category: "Cloud",
      credentialType: "Verified Credential",
      certificateUrl: "",
      verificationUrl: "",
      icon: "fas fa-cloud",
      verified: true,
      skills: ["Cloud Architecture", "Serverless Functions", "Distributed Storage", "DevOps"]
    },
    {
      id: "cert-ai-internship",
      title: "AI Systems Internship",
      issuer: "AI Internship Track",
      year: "2025",
      category: "Industry",
      credentialType: "Verified Credential",
      certificateUrl: "",
      verificationUrl: "",
      icon: "fas fa-briefcase",
      verified: true,
      skills: ["Production AI Systems", "System Automation", "Full-Stack Fusion"]
    },
    {
      id: "cert-hackai",
      title: "HackAI Workshop",
      issuer: "HackAI",
      year: "2024",
      category: "Workshop",
      credentialType: "Verified Credential",
      certificateUrl: "",
      verificationUrl: "",
      icon: "fas fa-laptop-code",
      verified: true,
      skills: ["Rapid Prototyping", "AI Integration", "Interactive Systems"]
    },
    {
      id: "cert-techfest",
      title: "TechFest Hackathon",
      issuer: "TechFest",
      year: "2025",
      category: "Hackathon",
      credentialType: "Verified Credential",
      certificateUrl: "",
      verificationUrl: "",
      icon: "fas fa-trophy",
      verified: true,
      skills: ["Problem Solving", "Real-Time Engineering", "Team Leadership"]
    },
    {
      id: "cert-gamedev",
      title: "GameDev Summit",
      issuer: "GameDev Summit",
      year: "2024",
      category: "Workshop",
      credentialType: "Verified Credential",
      certificateUrl: "",
      verificationUrl: "",
      icon: "fas fa-code",
      verified: true,
      skills: ["Game Physics", "3D Pipeline", "Shader Optimization"]
    }
  ],

  // Insights & Blog
  insights: [
    {
      title: "How I Built My AI Assistant",
      description: "From wake-word detection pipeline to DeepSeek API latency optimizations and GUI integration.",
      category: "AI Architecture",
      icon: "fas fa-microphone-lines",
      url: ""
    },
    {
      title: "My Unity Game Development Journey",
      description: "Building 3D multiplayer physics, custom collision engines, and battle royale mechanics.",
      category: "Game Engineering",
      icon: "fas fa-gamepad",
      url: ""
    },
    {
      title: "Building Advanced AI Systems from Scratch",
      description: "AI architecture, autonomous assistant loops, and scalable intelligent software design.",
      category: "Software Systems",
      icon: "fas fa-bolt",
      url: ""
    },
    {
      title: "DeepSeek API Integration Guide",
      description: "Optimizing streaming LLM tokens, prompt conditioning, and assistant responsiveness.",
      category: "LLM Engineering",
      icon: "fas fa-plug",
      url: ""
    },
    {
      title: "Future of Voice-First AI Agents",
      description: "Multi-modal perceptual computing, embedded voice synthesis, and proactive agents.",
      category: "Future Tech",
      icon: "fas fa-brain",
      url: ""
    },
    {
      title: "Building Real-World Smart Systems",
      description: "Bridging IoT telemetry with AI realtime dashboards and offline resilience.",
      category: "Smart Systems",
      icon: "fas fa-microchip",
      url: ""
    }
  ],

  // Track Record
  trackRecord: {
    education: {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Amrita School of Computing",
      duration: "2024 – Present",
      focus: "AI & Intelligent Systems, Game Architecture, Advanced Algorithms, and Software Engineering."
    },
    experience: [
      "Academic AI Systems: Architected JARVIS and VSS intelligent voice assistants.",
      "Game Jams & Hackathons: Active competitive builder and technical winner.",
      "Technical Workshop Facilitator: DeepSeek Integration and AI Assistant pipelines.",
      "Industry Pipeline: Actively preparing for next-gen software internships."
    ],
    achievements: [
      { title: "Best AI Prototype", event: "TechFest '25 Recognition", icon: "fas fa-trophy" },
      { title: "Unity Game Jam", event: "Top 5 Finalist & Innovation Rank", icon: "fas fa-gamepad" },
      { title: "Innovation Award", event: "Smart AI Voice Systems", icon: "fas fa-bolt" },
      { title: "Research Spotlight", event: "Low-latency Voice Assistants", icon: "fas fa-scroll" }
    ]
  },

  // Engineering Philosophy
  philosophy: [
    {
      quote: "My journey in technology is driven by one mission — to build intelligent systems that make life smarter, faster, and more efficient. From voice-controlled AI assistants and DeepSeek-powered automation to Unity-based game development and smart financial platforms, I focus on creating solutions that combine innovation with real-world usability. I believe the future belongs to those who can imagine it and engineer it.",
      author: "Sai Sanath Kumar",
      title: "AI Engineer • Game Developer • Innovation Builder"
    },
    {
      quote: "I believe in building technology that solves real-world problems. From developing advanced AI assistants like JARVIS and Vss, to creating interactive Unity games and smart automation systems, every project reflects my passion for innovation, problem-solving, and futuristic engineering. My goal is not just to write code, but to create intelligent systems that leave real impact.",
      author: "Sai Sanath Kumar",
      title: "AI Developer & Future Tech Innovator"
    }
  ],

  // Social & Professional URLs
  socialLinks: {
    github: "https://github.com/SaiSanathKumar-P",
    linkedin: "https://www.linkedin.com/in/punamalli-sai-sanath-kumar-72270834b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  },

  // Contact Details
  contact: {
    email: "punamalli.saisanathkumar2007@gmail.com",
    phone: "+91 8074058788",
    location: "Andhra Pradesh, India"
  },

  // Optional Form Endpoint (e.g., Formspree URL). Leave empty to use direct mailto draft handoff.
  contactFormEndpoint: "",

  // Resume Document Path
  resumeUrl: "assets/documents/resume.pdf"
};

// Freeze data in development to prevent unintentional mutations
Object.freeze(portfolioData);
