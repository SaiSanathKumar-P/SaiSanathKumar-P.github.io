/**
 * ==========================================================================
 * SAI SANATH KUMAR — MASTER APPLICATION ENGINE (js/app.js)
 * Architecture: Luxury Tech Cinematic Portfolio
 * Modules: Loader, Theme, Cursor, Video-Masked Name, Dialogs, Content, Nav, HeroEffects, Contact
 * ==========================================================================
 */

'use strict';

/* ==========================================================================
   1. LOADER MANAGER (Fast Branded SSK Intro)
   ========================================================================== */
class LoaderManager {
  constructor() {
    this.loader = document.getElementById('appLoader');
    this.fill = document.getElementById('loaderFill');
    this.percentText = document.getElementById('loaderPercent');
    this.progress = 0;
    this.isComplete = false;
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.init();
  }

  init() {
    if (!this.loader) return;

    if (this.prefersReducedMotion) {
      this.loader.classList.add('loaded');
      this.loader.style.display = 'none';
      return;
    }

    const step = () => {
      if (this.isComplete) return;
      if (this.progress < 88) {
        this.progress = Math.min(88, this.progress + 18);
        this.updateUI();
        requestAnimationFrame(() => setTimeout(step, 35));
      }
    };
    step();

    if (document.readyState === 'complete') {
      this.complete();
    } else {
      window.addEventListener('load', () => this.complete(), { once: true });
      setTimeout(() => this.complete(), 750);
    }
  }

  updateUI() {
    const p = Math.min(100, Math.round(this.progress));
    if (this.fill) this.fill.style.width = `${p}%`;
    if (this.percentText) this.percentText.textContent = `${p}%`;
  }

  complete() {
    if (this.isComplete) return;
    this.isComplete = true;
    this.progress = 100;
    this.updateUI();
    setTimeout(() => {
      this.loader?.classList.add('loaded');
      setTimeout(() => {
        if (this.loader) this.loader.style.display = 'none';
      }, 360);
    }, 120);
  }
}

/* ==========================================================================
   2. THEME MANAGER (Deterministic: theme-light, theme-dark, theme-both)
   ========================================================================== */
class ThemeManager {
  constructor() {
    this.themeBtn = document.getElementById('themeBtn');
    this.themeLabel = document.getElementById('themeLabel');
    this.themeDropdown = document.getElementById('themeDropdown');
    this.themeOptions = document.querySelectorAll('.theme-option');
    this.STORAGE_KEY = 'portfolio-theme';
    this.THEMES = { LIGHT: 'light', DARK: 'dark', BOTH: 'both' };
    this.init();
  }

  init() {
    let saved = localStorage.getItem(this.STORAGE_KEY) || localStorage.getItem('theme') || this.THEMES.BOTH;
    if (['auto-mode', 'both-mode', 'auto', 'both', 'theme-both'].includes(saved)) saved = this.THEMES.BOTH;
    else if (['light', 'light-mode', 'theme-light'].includes(saved)) saved = this.THEMES.LIGHT;
    else if (['dark', 'dark-mode', 'theme-dark'].includes(saved)) saved = this.THEMES.DARK;
    else saved = this.THEMES.BOTH;

    this.applyTheme(saved, true);

    this.themeBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = this.themeDropdown?.classList.toggle('active');
      this.themeBtn?.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    this.themeOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const dataVal = opt.getAttribute('data-theme');
        const next = dataVal === 'light' ? this.THEMES.LIGHT : dataVal === 'dark' ? this.THEMES.DARK : this.THEMES.BOTH;
        this.applyTheme(next, true);
        this.closeDropdown();
      });
    });

    document.addEventListener('click', (e) => {
      if (this.themeDropdown && !this.themeDropdown.contains(e.target)) {
        this.closeDropdown();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.themeDropdown?.classList.contains('active')) {
        this.closeDropdown();
        this.themeBtn?.focus();
      }
    });
  }

  closeDropdown() {
    this.themeDropdown?.classList.remove('active');
    this.themeBtn?.setAttribute('aria-expanded', 'false');
  }

  applyTheme(themeKey, save = true) {
    const body = document.body;
    const root = document.documentElement;
    const allClasses = ['theme-light', 'theme-dark', 'theme-both', 'light-mode', 'dark-mode', 'both-mode', 'auto-mode'];
    body.classList.remove(...allClasses);
    root.classList.remove(...allClasses);

    let labelText = 'Both';
    let iconSymbol = '◐';
    let activeDataVal = 'both';

    if (themeKey === 'light' || themeKey === 'theme-light' || themeKey === 'light-mode') {
      body.classList.add('theme-light');
      root.classList.add('theme-light');
      labelText = 'Light';
      iconSymbol = '☀';
      activeDataVal = 'light';
    } else if (themeKey === 'dark' || themeKey === 'theme-dark' || themeKey === 'dark-mode') {
      body.classList.add('theme-dark');
      root.classList.add('theme-dark');
      labelText = 'Dark';
      iconSymbol = '☾';
      activeDataVal = 'dark';
    } else {
      body.classList.add('theme-both');
      root.classList.add('theme-both');
    }

    if (this.themeLabel) this.themeLabel.textContent = labelText;
    const iconElem = this.themeBtn?.querySelector('.theme-icon');
    if (iconElem) iconElem.textContent = iconSymbol;

    this.themeOptions.forEach(opt => {
      const optVal = opt.getAttribute('data-theme');
      const isSelected = optVal === activeDataVal;
      opt.classList.toggle('active', isSelected);
      opt.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    if (save) {
      localStorage.setItem(this.STORAGE_KEY, activeDataVal);
      localStorage.removeItem('theme');
    }
  }
}

/* ==========================================================================
   3. PURE CUSTOM CURSOR SYSTEM (Normal State + Absorbed Button State + Ambient Glow)
   ========================================================================== */
class CursorManager {
  constructor() {
    this.dot = document.querySelector('.cursor-dot');
    this.ring = document.querySelector('.cursor-ring');
    this.ambient = document.getElementById('cursorAmbientGlow');
    this.portraitStage = document.getElementById('portraitStage');
    this.hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.mouseX = window.innerWidth / 2;
    this.mouseY = window.innerHeight / 2;
    this.ringX = this.mouseX;
    this.ringY = this.mouseY;
    this.glowX = this.mouseX;
    this.glowY = this.mouseY;
    this.cursorActive = false;

    this.init();
  }

  init() {
    if (!this.dot || !this.ring || !this.hasFinePointer) return;

    const showCursor = () => {
      this.dot.classList.add('is-visible');
      this.ring.classList.add('is-visible');
      this.ambient?.classList.add('is-active');
      this.cursorActive = true;
    };

    const hideCursor = () => {
      this.dot.classList.remove('is-visible');
      this.ring.classList.remove('is-visible');
      this.ambient?.classList.remove('is-active');
      this.cursorActive = false;
    };

    document.addEventListener('mousemove', (event) => {
      this.mouseX = event.clientX;
      this.mouseY = event.clientY;

      if (!this.cursorActive) {
        this.ringX = this.mouseX;
        this.ringY = this.mouseY;
        this.glowX = this.mouseX;
        this.glowY = this.mouseY;
      }

      showCursor();
      this.dot.style.transform = `translate3d(${this.mouseX}px, ${this.mouseY}px, 0) translate(-50%, -50%)`;
    }, { passive: true });

    document.addEventListener('mouseenter', () => showCursor());
    document.addEventListener('mouseleave', () => hideCursor());
    window.addEventListener('focus', () => showCursor());
    window.addEventListener('blur', () => hideCursor());

    // Preserve absorbed behavior over buttons & primary controls
    const cursorInteractiveSelector = 'button, a.cta-btn, a.nav-btn, a.btn-magnetic, a.btn-icon, a.nav-link, button.nav-btn, .theme-btn, .theme-option, .buttons, .button, .btn, .btn-magnetic, .btn-icon, .filter-btn, .menu-toggle, .back-to-top, .copy-chip-btn, input[type="button"], input[type="submit"], input[type="reset"], [role="button"]';

    document.addEventListener('mouseover', (e) => {
      if (e.target && e.target.closest && e.target.closest(cursorInteractiveSelector)) {
        this.setAbsorbedState(true);
      }
    }, { passive: true });

    document.addEventListener('mouseout', (e) => {
      if (e.target && e.target.closest && e.target.closest(cursorInteractiveSelector)) {
        const next = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest(cursorInteractiveSelector) : null;
        if (!next) {
          this.setAbsorbedState(false);
        }
      }
    }, { passive: true });

    const animateCursor = () => {
      this.ringX += (this.mouseX - this.ringX) * 0.30;
      this.ringY += (this.mouseY - this.ringY) * 0.30;
      this.ring.style.transform = `translate3d(${this.ringX}px, ${this.ringY}px, 0) translate(-50%, -50%)`;

      if (this.ambient && !this.prefersReducedMotion) {
        this.glowX += (this.mouseX - this.glowX) * 0.12;
        this.glowY += (this.mouseY - this.glowY) * 0.12;
        this.ambient.style.transform = `translate3d(${this.glowX}px, ${this.glowY}px, 0) translate(-50%, -50%)`;
      }

      if (this.portraitStage && !this.prefersReducedMotion && window.scrollY < window.innerHeight) {
        const nx = (this.mouseX / window.innerWidth - 0.5) * 12;
        const ny = (this.mouseY / window.innerHeight - 0.5) * 10;
        this.portraitStage.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
      }

      requestAnimationFrame(animateCursor);
    };

    animateCursor();
    this.initMagneticButtons();
  }

  setAbsorbedState(absorbed) {
    if (absorbed) {
      this.dot?.classList.add('is-absorbed');
      this.ring?.classList.add('is-absorbed');
    } else {
      this.dot?.classList.remove('is-absorbed');
      this.ring?.classList.remove('is-absorbed');
    }
  }

  initMagneticButtons() {
    if (!this.hasFinePointer || this.prefersReducedMotion) return;

    document.querySelectorAll('.btn-magnetic').forEach(btn => {
      if (btn.dataset.magneticBound) return;
      btn.dataset.magneticBound = 'true';

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${(x * 0.12).toFixed(1)}px, ${(y * 0.12).toFixed(1)}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  refreshInteractiveElements() {
    this.initMagneticButtons();
  }
}

/* ==========================================================================
   4. SIGNATURE VIDEO-MASKED HERO TYPOGRAPHY ("SAI SANATH KUMAR")
   Renders local video (`assets/videos/hero-name.mp4`) or procedural kinetic
   light-stream footage masked cleanly inside the letterforms via Canvas2D.
   ========================================================================== */
class HeroNameVideoMask {
  constructor() {
    this.wrapper = document.getElementById('heroNameCinema');
    this.video = document.getElementById('heroNameVideo');
    this.canvas = document.getElementById('heroNameCanvas');
    this.heading = document.getElementById('heroName');
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.videoReady = false;
    this.lines = [];
    this.metrics = null;
    this.time = 0;

    this.init();
  }

  init() {
    if (!this.wrapper || !this.canvas || !this.heading) return;

    this.ctx = this.canvas.getContext('2d');
    if (!this.ctx) return;

    this.mediaCanvas = document.createElement('canvas');
    this.mediaCtx = this.mediaCanvas.getContext('2d');
    if (!this.mediaCtx) return;

    // Configure local video source from data registry only when provided
    const videoUrl = (portfolioData?.profile?.heroVideoUrl || '').trim();
    if (this.video && videoUrl) {
      this.video.src = videoUrl;
      this.video.load();

      const markVideoReady = () => {
        if (this.video.readyState >= 2 && this.video.videoWidth > 0) {
          this.videoReady = true;
          this.video.play().catch(() => {});
        }
      };

      this.video.addEventListener('canplay', markVideoReady);
      this.video.addEventListener('loadeddata', markVideoReady);
      this.video.addEventListener('error', () => {
        this.videoReady = false;
      });
    }

    this.measureLayout();

    const ro = new ResizeObserver(() => this.measureLayout());
    ro.observe(this.wrapper);
    window.addEventListener('load', () => this.measureLayout(), { once: true });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => this.measureLayout());
    }

    this.wrapper.classList.add('canvas-active');

    if (this.prefersReducedMotion) {
      this.drawFrame(0);
      return;
    }

    const tick = () => {
      this.time += 0.016;
      this.drawFrame(this.time);
      requestAnimationFrame(tick);
    };
    tick();
  }

  measureLayout() {
    if (!this.heading || !this.canvas || !this.wrapper) return;
    const rect = this.heading.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const style = getComputedStyle(this.heading);
    const fontSize = parseFloat(style.fontSize) || 52;
    const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.08;
    const fontFamily = style.fontFamily || "'Space Grotesk', sans-serif";
    const fontWeight = style.fontWeight || '800';
    const textAlign = style.textAlign || 'left';
    const letterSpacing = style.letterSpacing || '0px';

    this.ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    if ('letterSpacing' in this.ctx) {
      this.ctx.letterSpacing = letterSpacing;
    }

    const words = (this.heading.textContent || 'SAI SANATH KUMAR').trim().split(/\s+/);
    const lines = [];
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (this.ctx.measureText(testLine).width <= rect.width + 4 || !currentLine) {
        currentLine = testLine;
      } else {
        lines.push(currentLine);
        currentLine = word;
      }
    }
    if (currentLine) lines.push(currentLine);

    const requiredHeight = Math.ceil(lines.length * lineHeight + 6);
    this.wrapper.style.minHeight = `${requiredHeight}px`;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.ceil(rect.width);
    this.height = Math.max(Math.ceil(rect.height), requiredHeight);

    this.canvas.width = Math.max(1, Math.floor(this.width * dpr));
    this.canvas.height = Math.max(1, Math.floor(this.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.mediaCanvas.width = this.canvas.width;
    this.mediaCanvas.height = this.canvas.height;
    this.mediaCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.lines = lines;
    this.metrics = { fontSize, lineHeight, fontFamily, fontWeight, textAlign, letterSpacing };
  }

  drawProceduralCinema(w, h, t) {
    const ctx = this.mediaCtx;
    const isLight = document.body.classList.contains('theme-light');

    // Rich opaque cinematic studio base inside offscreen media buffer
    const baseGrad = ctx.createLinearGradient(0, 0, w, h);
    if (isLight) {
      baseGrad.addColorStop(0, '#072A54');
      baseGrad.addColorStop(0.5, '#0284C7');
      baseGrad.addColorStop(1, '#083358');
    } else {
      baseGrad.addColorStop(0, '#092B52');
      baseGrad.addColorStop(0.45, '#0284C7');
      baseGrad.addColorStop(1, '#072244');
    }
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Primary high-speed cinematic light current sweeping across the typography
    const sweep1 = ((t * 0.34) % 1.8) - 0.4;
    const streak1 = ctx.createLinearGradient(w * (sweep1 - 0.42), 0, w * (sweep1 + 0.42), h);
    streak1.addColorStop(0, 'rgba(14, 165, 233, 0)');
    streak1.addColorStop(0.32, 'rgba(34, 211, 238, 0.72)');
    streak1.addColorStop(0.48, 'rgba(224, 242, 254, 0.96)');
    streak1.addColorStop(0.54, 'rgba(255, 255, 255, 0.98)');
    streak1.addColorStop(0.66, 'rgba(56, 189, 248, 0.78)');
    streak1.addColorStop(1, 'rgba(14, 165, 233, 0)');
    ctx.fillStyle = streak1;
    ctx.fillRect(0, 0, w, h);

    // Secondary opposing energy wave for dynamic contrast across both ends of the name
    const sweep2 = 1.25 - ((t * 0.22) % 1.65);
    const glowX = w * sweep2;
    const glowY = h * (0.48 + Math.sin(t * 1.1) * 0.24);
    const rad = ctx.createRadialGradient(glowX, glowY, 6, glowX, glowY, Math.max(w, h) * 0.42);
    rad.addColorStop(0, 'rgba(240, 249, 255, 0.88)');
    rad.addColorStop(0.3, 'rgba(34, 211, 238, 0.65)');
    rad.addColorStop(0.68, 'rgba(2, 132, 199, 0.32)');
    rad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);

    // Horizontal motion-blur telemetry bands (subtle studio film texture)
    ctx.fillStyle = 'rgba(224, 242, 254, 0.22)';
    const ribbonY1 = ((Math.sin(t * 1.6) * 0.42 + 0.5) * h);
    const ribbonY2 = ((Math.cos(t * 1.1) * 0.38 + 0.5) * h);
    ctx.fillRect(0, ribbonY1 - 2, w, 3.5);
    ctx.fillRect(0, ribbonY2 - 1, w, 2);
  }

  drawFrame(t) {
    if (!this.ctx || !this.mediaCtx || !this.metrics || !this.lines.length) return;
    const { width: w, height: h, ctx, mediaCtx, lines, metrics } = this;
    const isLight = document.body.classList.contains('theme-light');

    // Render complete media source into opaque offscreen canvas first
    mediaCtx.clearRect(0, 0, w, h);
    if (this.videoReady && this.video && this.video.videoWidth > 0) {
      const vw = this.video.videoWidth;
      const vh = this.video.videoHeight;
      const scale = Math.max(w / vw, h / vh);
      const dw = vw * scale;
      const dh = vh * scale;
      const dx = (w - dw) / 2;
      const dy = (h - dh) / 2;
      mediaCtx.drawImage(this.video, dx, dy, dw, dh);
    } else {
      this.drawProceduralCinema(w, h, t);
    }

    ctx.clearRect(0, 0, w, h);
    ctx.save();

    ctx.font = `${metrics.fontWeight} ${metrics.fontSize}px ${metrics.fontFamily}`;
    if ('letterSpacing' in ctx && metrics.letterSpacing) {
      ctx.letterSpacing = metrics.letterSpacing;
    }
    ctx.textBaseline = 'top';
    ctx.textAlign = metrics.textAlign === 'center' ? 'center' : 'left';
    const xPos = metrics.textAlign === 'center' ? w / 2 : 0;

    // 1. Draw solid text mask
    ctx.fillStyle = '#FFFFFF';
    lines.forEach((line, idx) => {
      ctx.fillText(line, xPos, idx * metrics.lineHeight);
    });

    // 2. Composite single opaque media canvas INSIDE letterforms only
    ctx.globalCompositeOperation = 'source-in';
    ctx.drawImage(this.mediaCanvas, 0, 0, w, h);

    // 3. Subtle luminous cyan edge outline for readability in all themes
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineWidth = isLight ? 1.4 : 1.1;
    ctx.strokeStyle = isLight ? 'rgba(2, 132, 199, 0.6)' : 'rgba(125, 211, 252, 0.55)';
    lines.forEach((line, idx) => {
      ctx.strokeText(line, xPos, idx * metrics.lineHeight);
    });

    ctx.restore();
  }
}

/* ==========================================================================
   5. NATIVE ACCESSIBLE DIALOG HELPER (Top-Layer + Exit Fallback + Light Dismiss)
   ========================================================================== */
const DialogHelper = (() => {
  let supportsDisplayTransition;

  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  async function closeDialog(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map(a => a.finished)),
          new Promise(r => setTimeout(r, 400))
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function setupDialog(dialog, closeBtn) {
    if (!dialog) return;

    closeBtn?.addEventListener('click', () => closeDialog(dialog));

    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeDialog(dialog);
    });

    // Light dismiss fallback when closedby="any" is unsupported
    if (!('closedBy' in HTMLDialogElement.prototype) && dialog.getAttribute('closedby') === 'any') {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e); });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) closeDialog(dialog);
      });
    }
  }

  return { setupDialog, closeDialog };
})();

/* ==========================================================================
   6. DYNAMIC CONTENT RENDERER (Driven Purely by portfolioData)
   ========================================================================== */
class ContentRenderer {
  constructor(cursorManager) {
    this.cursorManager = cursorManager;
    this.activeProjectFilter = 'all';
    this.activeSkillCategory = 'all';
    this.skillSearchQuery = '';
    this.activeTrackFilter = 'all';
  }

  renderAll() {
    this.renderHeroAndProfile();
    this.renderStats();
    this.renderSkills();
    this.initSkillControls();
    this.renderProjects();
    this.attachProjectFilters();
    this.renderCertifications();
    this.renderTrackRecord();
    this.attachTimelineFilters();
    this.renderInsights();
    this.renderPhilosophy();
    this.renderContactInfo();
    this.initModals();
    this.cursorManager?.refreshInteractiveElements();
  }

  renderHeroAndProfile() {
    const p = portfolioData.profile;
    const setElText = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };

    setElText('brandMonogram', p.monogram);
    setElText('brandName', p.name.toUpperCase());
    setElText('brandSub', p.brandDescriptor);
    setElText('heroStatusText', p.statusText);
    setElText('heroPrefix', p.headlinePrefix);
    setElText('heroTagline', p.tagline);

    const heroName = document.getElementById('heroName');
    if (heroName && p.headlineTitle) {
      heroName.textContent = p.headlineTitle;
      heroName.setAttribute('data-text', p.headlineTitle);
    }

    const avatarImg = document.getElementById('heroAvatarImg');
    if (avatarImg && p.avatarImage) {
      avatarImg.src = p.avatarImage;
      avatarImg.alt = `${p.name} - ${p.roles[0] || 'Engineer'}`;
    }

    ['resumeBtnHero', 'resumeBtnBottom'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.href = portfolioData.resumeUrl;
    });

    const gh = document.getElementById('heroGithubLink');
    if (gh) gh.href = portfolioData.socialLinks.github;
    const li = document.getElementById('heroLinkedinLink');
    if (li) li.href = portfolioData.socialLinks.linkedin;
  }

  renderStats() {
    const statsContainer = document.getElementById('statsGrid');
    if (!statsContainer) return;

    statsContainer.innerHTML = portfolioData.stats.map(s => {
      const hasPlus = s.label.trim().startsWith('+');
      const cleanLabel = hasPlus ? s.label.replace(/^\+\s*/, '') : s.label;
      return `
        <div class="stat-card">
          <div class="stat-icon"><i class="${this.escapeHTML(s.icon)}" aria-hidden="true"></i></div>
          <div class="stat-number" data-count="${Number(s.value) || 0}" data-suffix="${hasPlus ? '+' : ''}">0</div>
          <div class="stat-label">${this.escapeHTML(cleanLabel)}</div>
        </div>
      `;
    }).join('');
  }

  getSkillIcon(skillName) {
    const map = {
      'Python': 'fab fa-python',
      'Java': 'fab fa-java',
      'JavaScript': 'fab fa-js',
      'TypeScript': 'fas fa-code',
      'SQL': 'fas fa-database',
      'C': 'fas fa-terminal',
      'C++': 'fas fa-cogs',
      'Git/GitHub': 'fab fa-git-alt',
      'Ubuntu': 'fab fa-ubuntu',
      'Linux Terminal': 'fab fa-linux',
      'Unity Hub': 'fab fa-unity',
      'Unity 3D': 'fab fa-unity',
      'VS Code': 'fas fa-laptop-code',
      'PyCharm': 'fas fa-code',
      'DeepSeek API': 'fas fa-brain',
      'Speech Recognition': 'fas fa-microphone',
      'Wake Word Detection': 'fas fa-wave-square',
      'LLM Streaming Pipelines': 'fas fa-stream'
    };
    return map[skillName] || 'fas fa-microchip';
  }

  findProjectsUsingSkill(skill) {
    const term = skill.toLowerCase().replace('gui / ', '').replace('3d', '').trim();
    return portfolioData.projects.filter(proj => {
      const haystack = [
        ...(proj.technologies || []),
        proj.description || '',
        proj.title || ''
      ].join(' ').toLowerCase();
      if (term === 'speech recognition') return haystack.includes('speech') || haystack.includes('voice');
      if (term === 'deepseek api') return haystack.includes('deepseek');
      if (term === 'c#') return haystack.includes('c#');
      return haystack.includes(term);
    }).map(p => p.title);
  }

  renderSkills() {
    const container = document.getElementById('skillsCategoryGrid');
    if (!container) return;

    const categories = [
      { key: 'languages', title: 'Languages', icon: 'fas fa-code' },
      { key: 'aiCore', title: 'AI & Core Tech', icon: 'fas fa-microchip' },
      { key: 'devTools', title: 'Developer Tools', icon: 'fas fa-tools' },
      { key: 'softSkills', title: 'Soft Skills', icon: 'fas fa-users' }
    ];

    const query = this.skillSearchQuery.trim().toLowerCase();

    const blocks = categories
      .filter(cat => this.activeSkillCategory === 'all' || cat.key === this.activeSkillCategory)
      .map(cat => {
        const allItems = portfolioData.skills[cat.key] || [];
        const items = query ? allItems.filter(s => s.toLowerCase().includes(query)) : allItems;
        if (!items.length) return '';

        const pills = items.map(skill => `
          <button type="button" class="skill-pill" data-skill-name="${this.escapeHTML(skill)}" data-skill-cat="${this.escapeHTML(cat.title)}">
            <i class="${this.getSkillIcon(skill)}" aria-hidden="true"></i>
            <span>${this.escapeHTML(skill)}</span>
          </button>
        `).join('');

        return `
          <div class="skill-group">
            <div class="skill-header">
              <div class="skill-header-left">
                <i class="${cat.icon} skill-icon" aria-hidden="true"></i>
                <h3>${this.escapeHTML(cat.title)}</h3>
              </div>
              <span class="skill-count-tag">${items.length} items</span>
            </div>
            <div class="skill-badge-container">${pills}</div>
          </div>
        `;
      }).filter(Boolean);

    container.innerHTML = blocks.length
      ? blocks.join('')
      : `<div class="glass-panel"><p style="color: var(--text-muted);">No skills match "${this.escapeHTML(this.skillSearchQuery)}". Clear search to inspect all competencies.</p></div>`;

    const contextText = document.getElementById('skillContextText');
    container.querySelectorAll('.skill-pill').forEach(pill => {
      const inspectSkill = () => {
        container.querySelectorAll('.skill-pill').forEach(p => p.classList.remove('is-selected'));
        pill.classList.add('is-selected');
        const name = pill.getAttribute('data-skill-name') || '';
        const cat = pill.getAttribute('data-skill-cat') || '';
        const linked = this.findProjectsUsingSkill(name);
        if (contextText) {
          contextText.innerHTML = linked.length
            ? `<strong>${this.escapeHTML(name)}</strong> (${this.escapeHTML(cat)}) — Applied in: <strong>${linked.map(t => this.escapeHTML(t)).join(', ')}</strong>.`
            : `<strong>${this.escapeHTML(name)}</strong> — Core competency in <strong>${this.escapeHTML(cat)}</strong>.`;
        }
      };
      pill.addEventListener('mouseenter', inspectSkill);
      pill.addEventListener('click', inspectSkill);
    });
  }

  initSkillControls() {
    const tabs = document.querySelectorAll('#skillsTabs .filter-btn');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        this.activeSkillCategory = tab.getAttribute('data-skill-cat') || 'all';
        this.renderSkills();
      });
    });

    const searchInput = document.getElementById('skillSearchInput');
    searchInput?.addEventListener('input', (e) => {
      this.skillSearchQuery = e.target.value || '';
      this.renderSkills();
    });
  }

  getProjectBlueprintSVG(proj) {
    const title = proj.title.toLowerCase();
    if (title.includes('jarvis')) {
      return `
        <svg class="blueprint-svg" viewBox="0 0 280 170" fill="none" aria-hidden="true">
          <circle cx="140" cy="85" r="56" stroke="#08D7FF" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="6 4"/>
          <circle cx="140" cy="85" r="40" stroke="#38BDF8" stroke-opacity="0.7" stroke-width="1.8"/>
          <path d="M88 85 H106 L115 64 L126 106 L137 52 L148 114 L158 72 L168 94 L176 85 H192" stroke="#22D3EE" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="140" y="156" text-anchor="middle" fill="#7CA5D0" font-family="JetBrains Mono, monospace" font-size="9">VOICE WAKE-WORD // DEEPSEEK PIPELINE</text>
        </svg>`;
    }
    if (title.includes('hometwin')) {
      return `
        <svg class="blueprint-svg" viewBox="0 0 280 170" fill="none" aria-hidden="true">
          <path d="M72 86 L140 36 L208 86 V136 H72 Z" stroke="#08D7FF" stroke-opacity="0.6" stroke-width="1.6" stroke-linejoin="round"/>
          <rect x="118" y="88" width="44" height="48" rx="4" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="4 3"/>
          <circle cx="140" cy="66" r="10" fill="#08D7FF" fill-opacity="0.18" stroke="#22D3EE" stroke-width="1.8"/>
          <text x="140" y="158" text-anchor="middle" fill="#7CA5D0" font-family="JetBrains Mono, monospace" font-size="9">DIGITAL TWIN // SMART HOME CORE</text>
        </svg>`;
    }
    if (title.includes('mindvalut') || title.includes('mindvault')) {
      return `
        <svg class="blueprint-svg" viewBox="0 0 280 170" fill="none" aria-hidden="true">
          <polygon points="140,28 194,58 194,112 140,142 86,112 86,58" stroke="#08D7FF" stroke-opacity="0.5" stroke-width="1.5"/>
          <circle cx="140" cy="85" r="24" stroke="#22D3EE" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle cx="140" cy="85" r="9" fill="#08D7FF" fill-opacity="0.25" stroke="#38BDF8" stroke-width="1.8"/>
          <text x="140" y="158" text-anchor="middle" fill="#7CA5D0" font-family="JetBrains Mono, monospace" font-size="9">MINDVALUT AI // INTELLIGENT VAULT</text>
        </svg>`;
    }
    if (title.includes('edusense')) {
      return `
        <svg class="blueprint-svg" viewBox="0 0 280 170" fill="none" aria-hidden="true">
          <polygon points="140,38 210,70 140,102 70,70" stroke="#22D3EE" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M96 82 V114 C96 124 184 124 184 114 V82" stroke="#38BDF8" stroke-opacity="0.6" stroke-width="1.5"/>
          <circle cx="140" cy="70" r="6" fill="#08D7FF"/>
          <text x="140" y="154" text-anchor="middle" fill="#7CA5D0" font-family="JetBrains Mono, monospace" font-size="9">EDUSENSE AI // LEARNING INTELLIGENCE</text>
        </svg>`;
    }
    if (title.includes('expense') || title.includes('student')) {
      return `
        <svg class="blueprint-svg" viewBox="0 0 280 170" fill="none" aria-hidden="true">
          <rect x="44" y="34" width="192" height="104" rx="10" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1.4"/>
          <path d="M62 114 L96 92 L128 102 L166 64 L196 76 L220 48" stroke="#22D3EE" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="166" cy="64" r="4" fill="#08D7FF"/>
          <circle cx="220" cy="48" r="4.5" fill="#38BDF8"/>
          <text x="140" y="156" text-anchor="middle" fill="#7CA5D0" font-family="JetBrains Mono, monospace" font-size="9">FINTRACK ANALYTICS // BUDGET ENGINE</text>
        </svg>`;
    }
    if (title.includes('free fire')) {
      return `
        <svg class="blueprint-svg" viewBox="0 0 280 170" fill="none" aria-hidden="true">
          <circle cx="140" cy="85" r="52" stroke="#38BDF8" stroke-opacity="0.3" stroke-width="1.4"/>
          <circle cx="140" cy="85" r="24" stroke="#08D7FF" stroke-width="1.8"/>
          <line x1="140" y1="22" x2="140" y2="52" stroke="#22D3EE" stroke-width="1.8"/>
          <line x1="140" y1="118" x2="140" y2="148" stroke="#22D3EE" stroke-width="1.8"/>
          <line x1="76" y1="85" x2="106" y2="85" stroke="#22D3EE" stroke-width="1.8"/>
          <line x1="174" y1="85" x2="204" y2="85" stroke="#22D3EE" stroke-width="1.8"/>
          <text x="140" y="160" text-anchor="middle" fill="#7CA5D0" font-family="JetBrains Mono, monospace" font-size="9">UNITY 3D // MULTIPLAYER TACTICAL SYNC</text>
        </svg>`;
    }
    if (title.includes('kabaddi')) {
      return `
        <svg class="blueprint-svg" viewBox="0 0 280 170" fill="none" aria-hidden="true">
          <rect x="46" y="42" width="188" height="86" rx="8" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1.6"/>
          <line x1="140" y1="42" x2="140" y2="128" stroke="#08D7FF" stroke-width="1.8" stroke-dasharray="5 3"/>
          <circle cx="102" cy="85" r="9" fill="#08D7FF" fill-opacity="0.25" stroke="#22D3EE" stroke-width="1.8"/>
          <circle cx="182" cy="68" r="7" stroke="#38BDF8" stroke-width="1.5"/>
          <circle cx="182" cy="102" r="7" stroke="#38BDF8" stroke-width="1.5"/>
          <text x="140" y="152" text-anchor="middle" fill="#7CA5D0" font-family="JetBrains Mono, monospace" font-size="9">3D ARENA PHYSICS // RAID MECHANICS</text>
        </svg>`;
    }
    return `
      <svg class="blueprint-svg" viewBox="0 0 280 170" fill="none" aria-hidden="true">
        <circle cx="88" cy="85" r="14" stroke="#38BDF8" stroke-width="1.8"/>
        <circle cx="148" cy="54" r="14" stroke="#22D3EE" stroke-width="1.8"/>
        <circle cx="192" cy="104" r="14" stroke="#08D7FF" stroke-width="1.8"/>
        <line x1="100" y1="78" x2="136" y2="60" stroke="#38BDF8" stroke-opacity="0.6" stroke-width="1.5"/>
        <line x1="160" y1="62" x2="182" y2="94" stroke="#38BDF8" stroke-opacity="0.6" stroke-width="1.5"/>
        <line x1="102" y1="89" x2="178" y2="103" stroke="#38BDF8" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="140" y="152" text-anchor="middle" fill="#7CA5D0" font-family="JetBrains Mono, monospace" font-size="9">SEMANTIC INDEX // FULL-STACK PLATFORM</text>
      </svg>`;
  }

  renderProjects() {
    const spotlight = document.getElementById('featuredProjectSpotlight');
    const grid = document.getElementById('projectsGrid');
    if (!grid || !spotlight) return;

    const filtered = portfolioData.projects.filter(proj => {
      if (this.activeProjectFilter === 'all') return true;
      return proj.category.toLowerCase() === this.activeProjectFilter.toLowerCase();
    });

    const countBadge = document.getElementById('totalProjectsCount');
    if (countBadge) countBadge.textContent = portfolioData.projects.length.toString();

    if (this.activeProjectFilter === 'all' && filtered.length > 0) {
      const lead = filtered[0];
      const rest = filtered.slice(1);
      spotlight.innerHTML = this.generateProjectCardHTML(lead, 0, true);
      grid.innerHTML = rest.map((proj, idx) => this.generateProjectCardHTML(proj, idx + 1, false)).join('');
    } else {
      spotlight.innerHTML = '';
      grid.innerHTML = filtered.map(proj => {
        const origIdx = portfolioData.projects.indexOf(proj);
        return this.generateProjectCardHTML(proj, origIdx, false);
      }).join('');
    }

    document.querySelectorAll('[data-inspect-project]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-inspect-project'), 10);
        const proj = portfolioData.projects[idx];
        if (proj) this.openProjectModal(proj);
      });
    });

    this.cursorManager?.refreshInteractiveElements();
  }

  generateProjectCardHTML(proj, index, isSpotlight) {
    const techBadges = Array.isArray(proj.technologies)
      ? proj.technologies.map(t => `<span class="tech-pill">${this.escapeHTML(t)}</span>`).join('')
      : '';

    const visual = proj.image
      ? `<img src="${this.escapeHTML(proj.image)}" alt="${this.escapeHTML(proj.title)}" loading="lazy">`
      : this.getProjectBlueprintSVG(proj);

    const githubBtn = proj.github && proj.github !== '#'
      ? `<a href="${this.escapeHTML(proj.github)}" target="_blank" rel="noopener noreferrer" class="btn-magnetic secondary small"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>`
      : '';

    const demoBtn = proj.liveDemo && proj.liveDemo !== '#'
      ? `<a href="${this.escapeHTML(proj.liveDemo)}" target="_blank" rel="noopener noreferrer" class="btn-magnetic primary small"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Live Demo</a>`
      : '';

    const inspectBtn = `<button type="button" class="btn-magnetic ghost small" data-inspect-project="${index}"><i class="fas fa-expand-alt" aria-hidden="true"></i> Architecture</button>`;

    const wrapperClass = isSpotlight ? 'project-spotlight' : 'project-card-premium';

    const statusBadge = proj.status
      ? `<span class="status-flag-wip"><i class="fas fa-hammer" aria-hidden="true"></i> ${this.escapeHTML(proj.status)}</span>`
      : (proj.featured ? '<span class="featured-flag">FEATURED BUILD</span>' : '');

    return `
      <article class="${wrapperClass}">
        <div class="project-visual-blueprint">
          ${visual}
          <span class="project-category-badge">// ${this.escapeHTML(proj.category)}</span>
          ${statusBadge}
        </div>
        <div class="project-content">
          <h3 class="project-title">${this.escapeHTML(proj.title)}</h3>
          <p class="project-desc">${this.escapeHTML(proj.description)}</p>
          ${proj.problemSolved ? `<div class="project-meta-row"><strong>Problem Solved:</strong> ${this.escapeHTML(proj.problemSolved)}</div>` : ''}
          ${proj.role ? `<div class="project-meta-row"><strong>Role:</strong> ${this.escapeHTML(proj.role)}</div>` : ''}
          ${techBadges ? `<div class="project-tech-badges">${techBadges}</div>` : ''}
          <div class="project-buttons-row">
            ${inspectBtn}
            ${githubBtn}
            ${demoBtn}
          </div>
        </div>
      </article>
    `;
  }

  attachProjectFilters() {
    const filterButtons = document.querySelectorAll('.project-filters .filter-btn');
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        this.activeProjectFilter = btn.getAttribute('data-filter') || 'all';
        this.renderProjects();
      });
    });
  }

  renderCertifications() {
    const container = document.getElementById('certsContainer');
    if (!container) return;

    container.innerHTML = portfolioData.certifications.map(cert => {
      const hasExternalVerification = Boolean((cert.verificationUrl && cert.verificationUrl.trim()) || (cert.certificateUrl && cert.certificateUrl.trim()));
      const statusText = hasExternalVerification ? 'Verified Credential' : `${cert.category} Credential`;
      const statusIcon = hasExternalVerification ? 'fa-shield-alt' : 'fa-award';

      return `
        <div class="cert-card">
          <div class="cert-card-top">
            <i class="${this.escapeHTML(cert.icon || 'fas fa-certificate')} cert-icon" aria-hidden="true"></i>
            <span class="cert-year-pill">${this.escapeHTML(cert.year)}</span>
          </div>
          <h4 class="cert-name">${this.escapeHTML(cert.title)}</h4>
          <p class="cert-meta">${this.escapeHTML(cert.issuer)}</p>
          <span class="cert-badge-status"><i class="fas ${statusIcon}" aria-hidden="true"></i> ${this.escapeHTML(statusText)}</span>
          <button type="button" class="btn-cert" data-cert-id="${this.escapeHTML(cert.id || '')}" aria-label="Inspect ${this.escapeHTML(cert.title)} details">
            <span>View Details</span>
            <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.btn-cert').forEach(btn => {
      btn.addEventListener('click', () => {
        const certId = btn.getAttribute('data-cert-id');
        const cert = portfolioData.certifications.find(c => c.id === certId);
        if (cert) this.openCertificateModal(cert);
      });
    });
  }

  renderTrackRecord() {
    const timeline = document.getElementById('trackTimeline');
    if (!timeline) return;

    const edu = portfolioData.trackRecord.education;
    const entries = [];

    if (edu) {
      entries.push({
        type: 'education',
        badge: 'Education',
        date: edu.duration,
        title: edu.degree,
        subtitle: edu.institution,
        desc: edu.focus
      });
    }

    (portfolioData.trackRecord.experience || []).forEach(exp => {
      const parts = exp.split(':');
      entries.push({
        type: 'experience',
        badge: 'Experience Track',
        date: '2024 – Present',
        title: parts[0] ? parts[0].trim() : 'Engineering Track',
        subtitle: 'Systems & Development',
        desc: parts.slice(1).join(':').trim() || exp
      });
    });

    (portfolioData.trackRecord.achievements || []).forEach(ach => {
      entries.push({
        type: 'achievement',
        badge: 'Recognition',
        date: 'Milestone',
        title: ach.title,
        subtitle: ach.event,
        desc: `Recognized for technical execution and engineering design at ${ach.event}.`
      });
    });

    const filtered = entries.filter(item => this.activeTrackFilter === 'all' || item.type === this.activeTrackFilter);

    timeline.innerHTML = filtered.map(item => `
      <article class="timeline-item">
        <span class="timeline-marker" aria-hidden="true"></span>
        <div class="timeline-item-header">
          <span class="timeline-type-badge">${this.escapeHTML(item.badge)}</span>
          <span class="timeline-date">${this.escapeHTML(item.date)}</span>
        </div>
        <h3 class="timeline-title">${this.escapeHTML(item.title)}</h3>
        <div class="timeline-subtitle">${this.escapeHTML(item.subtitle)}</div>
        <p class="timeline-desc">${this.escapeHTML(item.desc)}</p>
      </article>
    `).join('');
  }

  attachTimelineFilters() {
    const buttons = document.querySelectorAll('.timeline-filters .filter-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        this.activeTrackFilter = btn.getAttribute('data-track-filter') || 'all';
        this.renderTrackRecord();
      });
    });
  }

  renderInsights() {
    const grid = document.getElementById('blogGrid');
    if (!grid) return;

    grid.innerHTML = portfolioData.insights.map((post, idx) => {
      const hasUrl = post.url && post.url.startsWith('http');
      const actionHTML = hasUrl
        ? `<a href="${this.escapeHTML(post.url)}" target="_blank" rel="noopener noreferrer" class="insight-read-btn"><span>Read Article</span><i class="fas fa-arrow-right" aria-hidden="true"></i></a>`
        : `<button type="button" class="insight-read-btn" data-insight-idx="${idx}"><span>Architecture Brief</span><i class="fas fa-arrow-right" aria-hidden="true"></i></button>`;

      return `
        <article class="blog-card glass-panel">
          <div class="blog-card-top">
            <div class="blog-icon-wrapper"><i class="${this.escapeHTML(post.icon || 'fas fa-microchip')}" aria-hidden="true"></i></div>
            <span class="blog-cat-pill">// ${this.escapeHTML(post.category)}</span>
          </div>
          <h3 class="blog-title">${this.escapeHTML(post.title)}</h3>
          <p class="blog-desc">${this.escapeHTML(post.description)}</p>
          <div class="blog-footer-row">
            ${actionHTML}
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-insight-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-insight-idx'), 10);
        const post = portfolioData.insights[idx];
        if (post) this.openInsightModal(post);
      });
    });
  }

  renderPhilosophy() {
    const container = document.getElementById('philosophyContainer');
    if (!container) return;

    container.innerHTML = portfolioData.philosophy.map(item => `
      <blockquote class="philosophy-statement">
        <span class="philosophy-mark" aria-hidden="true">&ldquo;</span>
        <p class="philosophy-quote">${this.escapeHTML(item.quote)}</p>
        <footer class="philosophy-attribution">
          <strong>${this.escapeHTML(item.author)}</strong> &mdash; ${this.escapeHTML(item.title)}
        </footer>
      </blockquote>
    `).join('');
  }

  renderContactInfo() {
    const c = portfolioData.contact;
    const s = portfolioData.socialLinks;

    const emailElem = document.getElementById('contactEmailVal');
    if (emailElem) {
      emailElem.textContent = c.email;
      emailElem.href = `mailto:${c.email}`;
    }

    const phoneElem = document.getElementById('contactPhoneVal');
    if (phoneElem) {
      phoneElem.textContent = c.phone;
      phoneElem.href = `tel:${c.phone.replace(/[^0-9+]/g, '')}`;
    }

    const locationElem = document.getElementById('contactLocationVal');
    if (locationElem) locationElem.textContent = c.location;

    const linkedinElem = document.getElementById('contactLinkedinVal');
    if (linkedinElem) {
      linkedinElem.href = s.linkedin;
      linkedinElem.textContent = 'punamalli-sai-sanath-kumar';
    }

    const githubElem = document.getElementById('contactGithubVal');
    if (githubElem) {
      githubElem.href = s.github;
      githubElem.textContent = 'github.com/SaiSanathKumar-P';
    }

    const copyBtn = document.getElementById('copyEmailBtn');
    copyBtn?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(c.email);
        const span = copyBtn.querySelector('span');
        if (span) span.textContent = 'Copied';
        setTimeout(() => { if (span) span.textContent = 'Copy'; }, 2000);
      } catch (_) {}
    });
  }

  initModals() {
    DialogHelper.setupDialog(document.getElementById('projectModal'), document.getElementById('projectModalClose'));
    DialogHelper.setupDialog(document.getElementById('certModal'), document.getElementById('certModalClose'));
    DialogHelper.setupDialog(document.getElementById('insightModal'), document.getElementById('insightModalClose'));
  }

  openProjectModal(proj) {
    const dialog = document.getElementById('projectModal');
    const body = document.getElementById('projectModalBody');
    if (!dialog || !body) return;

    const techPills = (proj.technologies || []).map(t => `<span class="tech-pill">${this.escapeHTML(t)}</span>`).join('');
    const featureList = (proj.features || []).map(f => `<li><i class="fas fa-check" aria-hidden="true"></i> <span>${this.escapeHTML(f)}</span></li>`).join('');
    const ghLink = proj.github && proj.github !== '#'
      ? `<a href="${this.escapeHTML(proj.github)}" target="_blank" rel="noopener noreferrer" class="btn-magnetic secondary small"><i class="fab fa-github" aria-hidden="true"></i> Source Repository</a>`
      : '';
    const demoLink = proj.liveDemo && proj.liveDemo !== '#'
      ? `<a href="${this.escapeHTML(proj.liveDemo)}" target="_blank" rel="noopener noreferrer" class="btn-magnetic primary small"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Launch Live Demo</a>`
      : '';

    body.innerHTML = `
      <div class="dialog-kicker">// ${this.escapeHTML(proj.category)} ARCHITECTURE${proj.status ? ` &bull; ${this.escapeHTML(proj.status.toUpperCase())}` : ''}</div>
      <h2 id="projectModalTitle" class="dialog-title">${this.escapeHTML(proj.title)}</h2>
      <p class="dialog-subtitle">${this.escapeHTML(proj.description)}</p>
      <div class="project-tech-badges">${techPills}</div>
      <div class="dialog-detail-grid">
        ${proj.role ? `<div class="dialog-detail-box"><strong>Role</strong><p>${this.escapeHTML(proj.role)}</p></div>` : ''}
        ${proj.problemSolved ? `<div class="dialog-detail-box"><strong>Problem Addressed</strong><p>${this.escapeHTML(proj.problemSolved)}</p></div>` : ''}
        ${proj.challenge ? `<div class="dialog-detail-box"><strong>Core Engineering Challenge</strong><p>${this.escapeHTML(proj.challenge)}</p></div>` : ''}
      </div>
      ${featureList ? `<h3 style="font-size:0.95rem;margin-bottom:8px;color:var(--text-primary);">Implemented Capabilities</h3><ul class="dialog-features-list">${featureList}</ul>` : ''}
      <div class="project-buttons-row">${demoLink}${ghLink}</div>
    `;

    dialog.showModal();
    this.cursorManager?.refreshInteractiveElements();
  }

  openCertificateModal(cert) {
    const dialog = document.getElementById('certModal');
    const body = document.getElementById('certModalBody');
    if (!dialog || !body) return;

    const hasFile = cert.certificateUrl && cert.certificateUrl.trim() !== '' && cert.certificateUrl !== '#';
    const hasVerify = cert.verificationUrl && cert.verificationUrl.trim() !== '' && cert.verificationUrl !== '#';
    const skillsPills = (cert.skills || []).map(s => `<span class="tech-pill">${this.escapeHTML(s)}</span>`).join('');

    let fileSection = '';
    if (hasFile) {
      fileSection = cert.certificateUrl.toLowerCase().endsWith('.pdf')
        ? `<iframe src="${this.escapeHTML(cert.certificateUrl)}" title="${this.escapeHTML(cert.title)}" style="width:100%;height:300px;border:none;border-radius:10px;margin-top:14px;"></iframe>`
        : `<img src="${this.escapeHTML(cert.certificateUrl)}" alt="${this.escapeHTML(cert.title)}" style="max-height:280px;border-radius:10px;margin:14px auto 0;">`;
    } else {
      fileSection = `
        <div class="cert-notice-box">
          <i class="fas fa-folder-open" aria-hidden="true"></i>
          <div>
            <strong>Document Link Pending Upload</strong>
            <p>Add the local certificate PDF/image path or issuer verification URL in <code>js/data.js</code> under <code>${this.escapeHTML(cert.id)}</code> to enable direct document preview.</p>
          </div>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="dialog-kicker">// ${this.escapeHTML(cert.category || 'CREDENTIAL')} &bull; ${this.escapeHTML(cert.year)}</div>
      <h2 id="certModalTitle" class="dialog-title">${this.escapeHTML(cert.title)}</h2>
      <p class="dialog-subtitle">Issued by <strong>${this.escapeHTML(cert.issuer)}</strong></p>
      ${skillsPills ? `<div class="project-tech-badges">${skillsPills}</div>` : ''}
      ${fileSection}
      ${hasVerify ? `<div class="project-buttons-row" style="margin-top:16px;"><a href="${this.escapeHTML(cert.verificationUrl)}" target="_blank" rel="noopener noreferrer" class="btn-magnetic primary small"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Verify at Issuer</a></div>` : ''}
    `;

    dialog.showModal();
  }

  openInsightModal(post) {
    const dialog = document.getElementById('insightModal');
    const body = document.getElementById('insightModalBody');
    if (!dialog || !body) return;

    body.innerHTML = `
      <div class="dialog-kicker">// ${this.escapeHTML(post.category)} &bull; ARCHITECTURE BRIEF</div>
      <h2 id="insightModalTitle" class="dialog-title">${this.escapeHTML(post.title)}</h2>
      <p class="dialog-subtitle">${this.escapeHTML(post.description)}</p>
      <div class="cert-notice-box">
        <i class="fas fa-file-lines" aria-hidden="true"></i>
        <div>
          <strong>Engineering Journal Abstract</strong>
          <p>This entry summarizes architectural decisions from my active builds. When a full external write-up is published, adding its URL in <code>js/data.js</code> links directly to the article.</p>
        </div>
      </div>
    `;

    dialog.showModal();
  }

  escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}

/* ==========================================================================
   7. NAVIGATION MANAGER (Floating Nav, Native Mobile Drawer, Back-to-Top)
   ========================================================================== */
class NavigationManager {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.scrollProgress = document.getElementById('scrollProgress');
    this.backToTop = document.getElementById('backToTopBtn');
    this.menuToggle = document.getElementById('menuToggle');
    this.drawerClose = document.getElementById('drawerClose');
    this.mobileDrawer = document.getElementById('mobileDrawer');
    this.desktopLinks = document.querySelectorAll('.nav-link');
    this.sections = document.querySelectorAll('section[id]');
    this.supportsScrollTimeline = window.CSS?.supports?.('animation-timeline', 'scroll()');
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => {
      this.handleScroll();
      this.updateActiveSection();
    }, { passive: true });

    DialogHelper.setupDialog(this.mobileDrawer, this.drawerClose);

    this.menuToggle?.addEventListener('click', () => {
      if (this.mobileDrawer && !this.mobileDrawer.open) {
        this.mobileDrawer.showModal();
        this.menuToggle.setAttribute('aria-expanded', 'true');
      }
    });

    this.mobileDrawer?.addEventListener('close', () => {
      this.menuToggle?.setAttribute('aria-expanded', 'false');
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        DialogHelper.closeDialog(this.mobileDrawer);
      });
    });

    this.backToTop?.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    });

    this.handleScroll();
    this.updateActiveSection();
  }

  handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (this.navbar) {
      this.navbar.classList.toggle('nav-scrolled', scrollY > 40);
    }
    if (this.backToTop) {
      this.backToTop.classList.toggle('is-visible', scrollY > 420);
    }
    if (this.scrollProgress && !this.supportsScrollTimeline) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      this.scrollProgress.style.transform = `scaleX(${ratio})`;
    }
  }

  updateActiveSection() {
    const scrollPos = (window.scrollY || window.pageYOffset) + 160;
    this.sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        this.desktopLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }
}

/* ==========================================================================
   8. HERO EFFECTS, PARTICLES, COUNTERS & SCROLL REVEAL FALLBACK
   ========================================================================== */
class HeroEffectsManager {
  constructor() {
    this.typedElem = document.getElementById('typedText');
    this.canvas = document.getElementById('particle-canvas');
    this.roleIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.roles = portfolioData.profile.roles || ['AI Systems Builder', 'Software Developer'];
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.init();
  }

  init() {
    this.initTyping();
    this.initParticles();
    this.initCounters();
    this.initScrollRevealFallback();
  }

  initTyping() {
    if (!this.typedElem) return;
    if (this.prefersReducedMotion) {
      this.typedElem.textContent = this.roles[0];
      return;
    }

    const typeLoop = () => {
      const currentRole = this.roles[this.roleIndex];
      this.charIndex += this.isDeleting ? -1 : 1;
      this.typedElem.textContent = currentRole.substring(0, this.charIndex);

      let delay = this.isDeleting ? 40 : 75;
      if (!this.isDeleting && this.charIndex === currentRole.length) {
        delay = 2100;
        this.isDeleting = true;
      } else if (this.isDeleting && this.charIndex === 0) {
        this.isDeleting = false;
        this.roleIndex = (this.roleIndex + 1) % this.roles.length;
        delay = 360;
      }
      setTimeout(typeLoop, delay);
    };
    typeLoop();
  }

  initParticles() {
    if (!this.canvas || this.prefersReducedMotion) return;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) return;

    let particles = [];
    const getCount = () => (window.innerWidth < 640 ? 16 : window.innerWidth < 1024 ? 28 : 44);

    const createParticles = () => {
      particles = [];
      const count = getCount();
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          size: Math.random() * 1.6 + 0.7,
          speedX: (Math.random() - 0.5) * 0.28,
          speedY: (Math.random() - 0.5) * 0.24,
          alpha: Math.random() * 0.35 + 0.12
        });
      }
    };

    const resize = () => {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
      createParticles();
    };

    const animate = () => {
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      const isLight = document.body.classList.contains('theme-light');
      const rgb = isLight ? '2, 132, 199' : '8, 215, 255';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = this.canvas.width;
        if (p.x > this.canvas.width) p.x = 0;
        if (p.y < 0) p.y = this.canvas.height;
        if (p.y > this.canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
        ctx.fill();

        // Connect subtle nearby nodes on desktop
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 16000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / 16000) * 0.08})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize, { passive: true });
    resize();
    animate();
  }

  initCounters() {
    const statsSection = document.getElementById('statsGrid');
    if (!statsSection) return;

    const setImmediate = () => {
      document.querySelectorAll('.stat-number').forEach(counter => {
        const target = counter.getAttribute('data-count') || '0';
        const suffix = counter.getAttribute('data-suffix') || '';
        counter.textContent = `${target}${suffix}`;
      });
    };

    if (this.prefersReducedMotion) {
      setImmediate();
      return;
    }

    let hasAnimated = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          this.animateNumbers();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(statsSection);
  }

  animateNumbers() {
    document.querySelectorAll('.stat-number').forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'), 10) || 0;
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 1100;
      const start = performance.now();

      const frame = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  }

  initScrollRevealFallback() {
    if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)') || this.prefersReducedMotion) {
      return;
    }
    const items = document.querySelectorAll('.reveal-on-scroll');
    items.forEach(el => el.classList.add('reveal-fallback-hidden'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-fallback-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach(el => observer.observe(el));
  }
}

/* ==========================================================================
   9. CONTACT FORM MANAGER (Post-Interaction Validation + Honest Delivery)
   ========================================================================== */
class ContactFormManager {
  constructor() {
    this.form = document.getElementById('contactForm');
    this.notification = document.getElementById('formNotification');
    this.submitBtn = document.getElementById('contactSubmitBtn');
    this.copyDraftBtn = document.getElementById('copyDraftBtn');
    this.init();
  }

  init() {
    if (!this.form) return;

    this.initFieldAccessibility();

    this.copyDraftBtn?.addEventListener('click', async () => {
      const name = this.form.querySelector('#userName')?.value.trim() || '';
      const email = this.form.querySelector('#userEmail')?.value.trim() || '';
      const msg = this.form.querySelector('#userMessage')?.value.trim() || '';
      if (!msg) {
        this.showFeedback('Enter your message before copying.', 'error');
        return;
      }
      const draft = `To: ${portfolioData.contact.email}\nFrom: ${name} <${email}>\n\n${msg}`;
      try {
        await navigator.clipboard.writeText(draft);
        this.showFeedback('Message draft copied to clipboard.', 'info');
      } catch (_) {
        this.showFeedback('Clipboard unavailable in this context.', 'error');
      }
    });

    this.form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const fields = [...this.form.querySelectorAll('input, textarea')];
      let firstInvalid = null;
      const emailField = this.form.querySelector('#userEmail');
      const strictEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      fields.forEach(field => {
        const isEmailField = field === emailField;
        const valid = field.checkValidity() && (!isEmailField || strictEmail.test(field.value.trim()));
        field.classList.toggle('user-invalid-fallback', !valid);
        field.classList.toggle('user-valid-fallback', valid);
        field.setAttribute('aria-invalid', valid ? 'false' : 'true');
        this.linkError(field, !valid);
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        this.showFeedback('Please review the highlighted fields above.', 'error');
        return;
      }

      const name = this.form.querySelector('#userName').value.trim();
      const email = emailField.value.trim();
      const message = this.form.querySelector('#userMessage').value.trim();
      const endpoint = (portfolioData.contactFormEndpoint || '').trim();

      if (endpoint) {
        await this.submitToEndpoint(endpoint, { name, email, message });
      } else {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nReply-To: ${email}\n\n${message}`);
        window.location.href = `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
        this.showFeedback(`Opening your mail client addressed to ${portfolioData.contact.email}.`, 'info');
      }
    });
  }

  async submitToEndpoint(endpoint, payload) {
    const label = this.submitBtn?.querySelector('span');
    if (this.submitBtn) this.submitBtn.disabled = true;
    if (label) label.textContent = 'Sending...';
    this.showFeedback('Sending your message...', 'info');

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          _replyto: payload.email,
          _subject: `Portfolio Inquiry from ${payload.name}`,
          _template: 'table',
          message: payload.message
        })
      });

      const data = await res.json().catch(() => ({}));
      const msgLower = String(data.message || '').toLowerCase();

      if (res.ok && (data.success === true || data.success === 'true')) {
        this.showFeedback(`Message sent to ${portfolioData.contact.email}. Thank you for reaching out!`, 'success');
        this.form.reset();
        this.form.querySelectorAll('input, textarea').forEach(el => {
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          el.setAttribute('aria-invalid', 'false');
          this.linkError(el, false);
        });
      } else if (msgLower.includes('activate') || msgLower.includes('confirm')) {
        this.showFeedback(
          `One-time verification needed: check ${portfolioData.contact.email} inbox/spam and click "Activate Form" from FormSubmit, then resend.`,
          'info'
        );
      } else {
        throw new Error(data.message || `HTTP ${res.status}`);
      }
    } catch (_) {
      this.showFeedback(
        `Direct send could not complete (offline or blocked). You can copy your message or email ${portfolioData.contact.email} directly.`,
        'error'
      );
    } finally {
      if (this.submitBtn) this.submitBtn.disabled = false;
      if (label) label.textContent = 'Compose & Send';
    }
  }

  linkError(el, shown) {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(id => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  }

  initFieldAccessibility() {
    const dirtyState = new WeakMap();
    const strictEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const syncField = (el) => {
      if (!el.matches?.('input, textarea')) return;
      const isEmail = el.type === 'email';
      const isValid = el.checkValidity() && (!isEmail || strictEmail.test(el.value.trim()));
      const isInvalid = !isValid;
      el.classList.toggle('user-invalid-fallback', isInvalid);
      el.classList.toggle('user-valid-fallback', isValid && el.value.trim().length > 0);
      el.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
      this.linkError(el, isInvalid);
    };

    this.form.querySelectorAll('input, textarea').forEach(el => {
      el.setAttribute('aria-invalid', 'false');

      el.addEventListener('blur', () => {
        const st = dirtyState.get(el) || { interacted: false };
        dirtyState.set(el, { interacted: st.interacted, blurred: true });
        if (st.interacted) syncField(el);
      });

      el.addEventListener('input', () => {
        const st = dirtyState.get(el) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(el, st);
        if (st.blurred || el.getAttribute('aria-invalid') === 'true' || el.classList.contains('user-invalid-fallback')) {
          syncField(el);
        }
        if (this.notification?.classList.contains('error')) {
          const allValid = [...this.form.querySelectorAll('input, textarea')].every(f => {
            const isEmailField = f.type === 'email';
            return f.checkValidity() && (!isEmailField || strictEmail.test(f.value.trim()));
          });
          if (allValid) this.showFeedback('', '');
        }
      });
    });
  }

  showFeedback(msg, type) {
    if (!this.notification) return;
    this.notification.textContent = msg;
    this.notification.className = `form-notification ${type}`;
  }
}

/* ==========================================================================
   9.5 ADAPTIVE PORTRAIT NUCLEUS & MULTI-PLANE ATOMIC TOOL ORBITS
   ========================================================================== */
class AtomPortraitEngine {
  constructor() {
    this.stage = document.getElementById('portraitStage');
    this.frame = document.getElementById('portraitFrame');
    this.img = document.getElementById('heroAvatarImg');
    this.svg = document.getElementById('atomOrbitSvg');
    this.electronsContainer = document.getElementById('atomElectrons');
    this.electrons = [...document.querySelectorAll('#atomElectrons .atom-electron')];
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.orbits = [];
    this.angleTime = 0;
    this.init();
  }

  init() {
    if (!this.stage || !this.frame || !this.img || !this.svg) return;

    const onImageReady = () => {
      this.allocateImageFrame();
      this.buildOrbits();
    };

    if (this.img.complete && this.img.naturalWidth > 0) {
      onImageReady();
    } else {
      this.img.addEventListener('load', onImageReady, { once: true });
    }

    const ro = new ResizeObserver(() => this.buildOrbits());
    ro.observe(this.frame);
    ro.observe(this.stage);
    window.addEventListener('resize', () => this.allocateImageFrame(), { passive: true });

    if (this.prefersReducedMotion) {
      this.updateElectrons(0);
      return;
    }

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      this.angleTime += dt;
      this.updateElectrons(this.angleTime);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  allocateImageFrame() {
    const nw = this.img.naturalWidth;
    const nh = this.img.naturalHeight;
    if (!nw || !nh) return;

    const ratio = nw / nh;
    this.frame.style.aspectRatio = `${nw} / ${nh}`;

    const isMobile = window.innerWidth <= 640;
    if (ratio < 0.85) {
      // Portrait orientation
      this.frame.style.width = isMobile ? 'min(64vw, 230px)' : 'clamp(235px, 23vw, 295px)';
    } else if (ratio > 1.15) {
      // Landscape orientation: generous, commanding studio frame
      this.frame.style.width = isMobile ? 'min(76vw, 295px)' : 'clamp(320px, 31vw, 430px)';
    } else {
      // Square / balanced orientation
      this.frame.style.width = isMobile ? 'min(70vw, 265px)' : 'clamp(280px, 27vw, 360px)';
    }
  }

  buildOrbits() {
    const sw = this.stage.offsetWidth;
    const sh = this.stage.offsetHeight;
    const bw = this.frame.offsetWidth;
    const bh = this.frame.offsetHeight;
    if (!sw || !sh || !bw || !bh) return;

    const cx = sw / 2;
    const cy = sh / 2;

    // 3 intersecting orbital rings tilted in distinct directions around the enlarged nucleus
    const maxRx = sw * 0.48;
    const maxRy = sh * 0.48;

    this.orbits = [
      {
        rx: Math.min(maxRx, bw * 0.62 + 38),
        ry: Math.min(maxRy, bh * 0.56 + 34),
        tiltDeg: -26,
        speed: 0.52,
        dashed: false
      },
      {
        rx: Math.min(maxRx, bw * 0.62 + 38),
        ry: Math.min(maxRy, bh * 0.56 + 34),
        tiltDeg: 26,
        speed: -0.45,
        dashed: true
      },
      {
        rx: Math.min(maxRx, bw * 0.57 + 34),
        ry: Math.min(maxRy, bh * 0.61 + 36),
        tiltDeg: 2,
        speed: 0.35,
        dashed: false
      }
    ];

    this.svg.setAttribute('viewBox', `0 0 ${sw} ${sh}`);
    this.svg.innerHTML = this.orbits.map(o => `
      <ellipse
        cx="${cx}"
        cy="${cy}"
        rx="${o.rx.toFixed(1)}"
        ry="${o.ry.toFixed(1)}"
        transform="rotate(${o.tiltDeg} ${cx} ${cy})"
        class="atom-orbit-ellipse ${o.dashed ? 'is-dashed' : ''}"
      />
    `).join('');

    this.boxHalfW = bw / 2;
    this.boxHalfH = bh / 2;

    if (this.prefersReducedMotion) {
      this.updateElectrons(0);
    }
  }

  updateElectrons(t) {
    if (!this.orbits.length || !this.electrons.length) return;

    this.electrons.forEach(el => {
      const orbitIdx = parseInt(el.getAttribute('data-orbit'), 10) || 0;
      const offset = parseFloat(el.getAttribute('data-offset')) || 0;
      const orbit = this.orbits[orbitIdx];
      if (!orbit) return;

      const theta = t * orbit.speed + offset;
      const tiltRad = (orbit.tiltDeg * Math.PI) / 180;

      // Local coordinates on ellipse
      const lx = orbit.rx * Math.cos(theta);
      const ly = orbit.ry * Math.sin(theta);

      // Rotate into stage plane
      const px = lx * Math.cos(tiltRad) - ly * Math.sin(tiltRad);
      const py = lx * Math.sin(tiltRad) + ly * Math.cos(tiltRad);

      // Depth simulation: back half of orbit dips behind the portrait nucleus, keeping face 100% clear
      const depth = Math.sin(theta);
      const insidePortrait = Math.abs(px) < (this.boxHalfW + 10) && Math.abs(py) < (this.boxHalfH + 10);
      const behindNucleus = insidePortrait || depth < -0.15;

      const scale = behindNucleus ? 0.84 : 0.94 + Math.max(0, depth) * 0.14;
      const opacity = insidePortrait ? 0.35 : (depth < 0 ? 0.65 : 1);

      el.style.zIndex = behindNucleus ? '2' : '6';
      el.style.opacity = opacity.toFixed(2);
      el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    });
  }
}

/* ==========================================================================
   10. APPLICATION BOOTSTRAPPER
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const loaderManager = new LoaderManager();
  const themeManager = new ThemeManager();
  const cursorManager = new CursorManager();
  const navManager = new NavigationManager();
  const contentRenderer = new ContentRenderer(cursorManager);
  contentRenderer.renderAll();

  const heroNameMask = new HeroNameVideoMask();
  const atomPortraitEngine = new AtomPortraitEngine();
  const effectsManager = new HeroEffectsManager();
  const contactFormManager = new ContactFormManager();

  window.appInstance = {
    loaderManager,
    themeManager,
    cursorManager,
    navManager,
    contentRenderer,
    heroNameMask,
    atomPortraitEngine,
    effectsManager,
    contactFormManager
  };
});
