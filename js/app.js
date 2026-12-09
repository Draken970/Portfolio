/**
 * Sarvesh Wadkar — 3D Developer Portfolio Logic
 * Three.js 3D Interactive Canvases, Alternating Timeline, 3D Tilt Cards & System Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbarScroll();
  initMobileMenu();
  init3DStarfield();
  initHero3DCanvas();
  initContactEarth3D();
  initArchitectureExplorer();
  initProjectFiltering();
  initTerminal();
  initContactForm();
  initCopyButtons();
  initResumeModal();
  initSmoothScroll();
  initMetricsCounter();
  initCaseStudyModal();
  initBackgroundMusic();
  initHeroTypewriter();
  initCustomCursor();
  initMagneticButton();
  initISTClock();
  initLenisAndMotion();
  initReelsViewer();
});

/* --------------------------------------------------------------------------
   0. Theme Toggle Controller (Light & Dark Theme Switcher)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const desktopBtn = document.getElementById('theme-toggle-btn');
  const mobileBtn = document.getElementById('theme-toggle-mobile-btn');
  const mobileLabel = document.querySelector('.theme-mobile-label');

  function getActiveTheme() {
    return document.documentElement.getAttribute('data-theme') || 'dark';
  }

  function updateThemeUI(theme) {
    const isLight = theme === 'light';
    const nextThemeTitle = isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme';

    if (desktopBtn) {
      desktopBtn.setAttribute('title', nextThemeTitle);
      desktopBtn.setAttribute('aria-label', nextThemeTitle);
      desktopBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    }

    if (mobileBtn) {
      mobileBtn.setAttribute('title', nextThemeTitle);
      mobileBtn.setAttribute('aria-label', nextThemeTitle);
    }

    if (mobileLabel) {
      mobileLabel.textContent = isLight ? 'Theme: Light Mode' : 'Theme: Dark Mode';
    }
  }

  function setTheme(newTheme, persist = true) {
    document.documentElement.classList.add('theme-transitioning');
    document.documentElement.setAttribute('data-theme', newTheme);
    if (persist) {
      try {
        localStorage.setItem('portfolio-theme', newTheme);
      } catch (e) { }
    }
    updateThemeUI(newTheme);

    window.clearTimeout(window.__themeTransitionTimeout);
    window.__themeTransitionTimeout = window.setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 400);

    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: newTheme } }));
  }

  function toggleTheme() {
    const current = getActiveTheme();
    const next = current === 'light' ? 'dark' : 'light';
    setTheme(next);
  }

  if (desktopBtn) {
    desktopBtn.addEventListener('click', toggleTheme);
  }

  if (mobileBtn) {
    mobileBtn.addEventListener('click', toggleTheme);
  }

  // Expose global helper for terminal command
  window.__setPortfolioTheme = setTheme;

  updateThemeUI(getActiveTheme());
}

/* --------------------------------------------------------------------------
   1. Navbar Scroll State & Spy
   -------------------------------------------------------------------------- */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentId = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   2. Mobile Menu Toggle
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const mobileTerminalBtn = document.querySelector('.btn-terminal-mobile');

  if (!toggleBtn || !navLinks) return;

  function openMenu() {
    navLinks.classList.add('open');
    toggleBtn.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    if (backdrop) backdrop.classList.add('active');
    document.body.classList.add('nav-open');
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    toggleBtn.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    if (backdrop) backdrop.classList.remove('active');
    document.body.classList.remove('nav-open');
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (navLinks.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
  }

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  if (mobileTerminalBtn) {
    mobileTerminalBtn.addEventListener('click', () => {
      closeMenu();
      const terminalOverlay = document.querySelector('.terminal-modal-overlay');
      const terminalInput = document.getElementById('terminal-cli-input');
      if (terminalOverlay) {
        terminalOverlay.classList.add('open');
        if (terminalInput) setTimeout(() => terminalInput.focus(), 150);
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navLinks.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Fullscreen 3D Starfield Canvas (Signature 3D Portfolio Background)
   -------------------------------------------------------------------------- */
function init3DStarfield() {
  const canvas = document.getElementById('stars-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let animId = null;
  const isMobile = () => window.innerWidth <= 768;

  function updateDimensions() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  const stars = [];
  const numStars = 650;
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener('mousemove', (e) => {
    if (isMobile()) return;
    mouseX = (e.clientX - width / 2) * 0.0004;
    mouseY = (e.clientY - height / 2) * 0.0004;
  });

  for (let i = 0; i < numStars; i++) {
    stars.push({
      x: (Math.random() - 0.5) * 2000,
      y: (Math.random() - 0.5) * 2000,
      z: Math.random() * 1500 + 50,
      radius: Math.random() * 1.4 + 0.6,
      isAlt: Math.random() > 0.4
    });
  }

  function renderStars() {
    // If resized to mobile, stop animation loop to improve performance and battery
    if (isMobile()) {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      ctx.clearRect(0, 0, width, height);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const fov = 400;
    const cx = width / 2;
    const cy = height / 2;

    for (let i = 0; i < stars.length; i++) {
      const star = stars[i];

      // Subtle rotation and mouse parallax
      const cosX = Math.cos(mouseX);
      const sinX = Math.sin(mouseX);
      const cosY = Math.cos(mouseY);
      const sinY = Math.sin(mouseY);

      // Rotate around Y
      let x = star.x * cosX - star.z * sinX;
      let z = star.z * cosX + star.x * sinX;

      // Rotate around X
      let y = star.y * cosY - z * sinY;
      z = z * cosY + star.y * sinY;

      // Drift forward
      star.z -= 0.6;
      if (star.z <= 10) {
        star.z = 1500;
      }

      const scale = fov / (fov + z);
      const px = cx + x * scale;
      const py = cy + y * scale;

      if (px >= 0 && px <= width && py >= 0 && py <= height && z > -fov) {
        const baseColor = isLight
          ? (star.isAlt ? 'rgba(77, 124, 15, ' : 'rgba(10, 10, 15, ')
          : (star.isAlt ? 'rgba(255, 255, 255, ' : 'rgba(198, 255, 61, ');
        const alphaMultiplier = isLight ? 0.35 : 0.85;
        const alpha = Math.min(1, Math.max(0.12, (1 - z / 1500) * alphaMultiplier));
        ctx.beginPath();
        ctx.arc(px, py, star.radius * scale * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = baseColor + alpha + ')';
        ctx.fill();
      }
    }

    animId = requestAnimationFrame(renderStars);
  }

  function handleResize() {
    updateDimensions();
    if (isMobile()) {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      ctx.clearRect(0, 0, width, height);
    } else {
      if (!animId) {
        animId = requestAnimationFrame(renderStars);
      }
    }
  }

  window.addEventListener('resize', handleResize);
  handleResize();
}

/* --------------------------------------------------------------------------
   4. Hero 3D Interactive Cyber Core / Floating Tech Hologram
   -------------------------------------------------------------------------- */
function initHero3DCanvas() {
  const canvas = document.getElementById('hero-3d-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let animId = null;
  let isVisible = true;

  function updateDimensions() {
    if (!canvas.parentElement) return;
    const isSmallMobile = window.innerWidth <= 640;
    if (isSmallMobile) {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      return;
    }
    const isMobile = window.innerWidth <= 768;
    // Lower DPR on mobile/tablet to 1.0; clamp desktop to 1.5
    dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    width = canvas.parentElement.offsetWidth;
    height = canvas.parentElement.offsetHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
  }

  updateDimensions();
  window.addEventListener('resize', updateDimensions);

  // 3D Icosahedron Vertices
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVertices = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
  ];

  // Edges connecting vertices
  const edges = [];
  const radius = 105;
  const vertices = rawVertices.map(v => {
    const len = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
    return [(v[0] / len) * radius, (v[1] / len) * radius, (v[2] / len) * radius];
  });

  // Calculate edges between closest pairs
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const d = Math.hypot(
        vertices[i][0] - vertices[j][0],
        vertices[i][1] - vertices[j][1],
        vertices[i][2] - vertices[j][2]
      );
      if (d < radius * 1.15) {
        edges.push([i, j]);
      }
    }
  }

  // Floating particles inside and around core
  const coreParticles = [];
  for (let i = 0; i < 40; i++) {
    coreParticles.push({
      theta: Math.random() * Math.PI * 2,
      phi: Math.acos(Math.random() * 2 - 1),
      r: radius * (0.4 + Math.random() * 0.9),
      speed: (Math.random() - 0.5) * 0.02
    });
  }

  let rotX = 0.2;
  let rotY = 0.4;
  let targetRotX = 0.2;
  let targetRotY = 0.4;

  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => (isDragging = false));

  window.addEventListener('mousemove', (e) => {
    if (isDragging) {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      targetRotY += dx * 0.01;
      targetRotX += dy * 0.01;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    } else {
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist < 400) {
        targetRotY += (e.clientX - cx) * 0.00003;
        targetRotX += (e.clientY - cy) * 0.00003;
      }
    }
  });

  // Touch Drag Support for Mobile & Tablets
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      lastMouseX = e.touches[0].clientX;
      lastMouseY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => { isDragging = false; }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length === 1) {
      const dx = e.touches[0].clientX - lastMouseX;
      const dy = e.touches[0].clientY - lastMouseY;
      targetRotY += dx * 0.012;
      targetRotX += dy * 0.012;
      lastMouseX = e.touches[0].clientX;
      lastMouseY = e.touches[0].clientY;
    }
  }, { passive: true });

  function renderHero3D() {
    if (!isVisible) {
      animId = null;
      return;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    targetRotY += 0.006;
    rotX += (targetRotX - rotX) * 0.08;
    rotY += (targetRotY - rotY) * 0.08;

    const cx = width / 2;
    const cy = height / 2;
    const fov = 340;

    // Projected vertices
    const projected = vertices.map(([x, y, z]) => {
      // Rotate Y
      let x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
      let z1 = z * Math.cos(rotY) + x * Math.sin(rotY);

      // Rotate X
      let y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
      let z2 = z1 * Math.cos(rotX) + y * Math.sin(rotX);

      const scale = fov / (fov + z2 + 100);
      return {
        x: cx + x1 * scale,
        y: cy + y2 * scale,
        z: z2,
        scale
      };
    });

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    // Outer Orbital Ring 1
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2; a += 0.1) {
      const ox = Math.cos(a) * (radius * 1.5);
      const oz = Math.sin(a) * (radius * 1.5);
      const oy = 0;

      let x1 = ox * Math.cos(rotY * 0.8) - oz * Math.sin(rotY * 0.8);
      let z1 = oz * Math.cos(rotY * 0.8) + ox * Math.sin(rotY * 0.8);
      let y2 = oy * Math.cos(rotX * 0.8 + 0.4) - z1 * Math.sin(rotX * 0.8 + 0.4);
      let z2 = z1 * Math.cos(rotX * 0.8 + 0.4) + oy * Math.sin(rotX * 0.8 + 0.4);

      const scale = fov / (fov + z2 + 100);
      const px = cx + x1 * scale;
      const py = cy + y2 * scale;

      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = isLight ? 'rgba(77, 124, 15, 0.45)' : 'rgba(198, 255, 61, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Outer Orbital Ring 2 (Crisp Silver-White)
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2; a += 0.1) {
      const ox = Math.cos(a) * (radius * 1.35);
      const oy = Math.sin(a) * (radius * 1.35);
      const oz = 0;

      let x1 = ox * Math.cos(-rotY * 0.6) - oz * Math.sin(-rotY * 0.6);
      let z1 = oz * Math.cos(-rotY * 0.6) + ox * Math.sin(-rotY * 0.6);
      let y2 = oy * Math.cos(-rotX * 0.6 - 0.5) - z1 * Math.sin(-rotX * 0.6 - 0.5);
      let z2 = z1 * Math.cos(-rotX * 0.6 - 0.5) + oy * Math.sin(-rotX * 0.6 - 0.5);

      const scale = fov / (fov + z2 + 100);
      const px = cx + x1 * scale;
      const py = cy + y2 * scale;

      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = isLight ? 'rgba(10, 10, 15, 0.25)' : 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Draw Edges with glowing gradient
    edges.forEach(([i, j]) => {
      const p1 = projected[i];
      const p2 = projected[j];
      const avgZ = (p1.z + p2.z) / 2;
      const alpha = Math.max(0.15, Math.min(0.9, (avgZ + radius) / (radius * 2) * 0.8 + 0.2));

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = isLight ? `rgba(77, 124, 15, ${alpha})` : `rgba(198, 255, 61, ${alpha})`;
      ctx.lineWidth = 1.8 * Math.max(p1.scale, p2.scale);
      ctx.stroke();
    });

    // Draw Vertices Nodes
    projected.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4 * p.scale, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? '#4d7c0f' : '#ffffff';
      ctx.shadowColor = isLight ? '#4d7c0f' : '#c6ff3d';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Central core glow
    const coreGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, radius * 0.75);
    if (isLight) {
      coreGrad.addColorStop(0, 'rgba(198, 255, 61, 0.45)');
      coreGrad.addColorStop(0.5, 'rgba(77, 124, 15, 0.15)');
      coreGrad.addColorStop(1, 'rgba(77, 124, 15, 0)');
    } else {
      coreGrad.addColorStop(0, 'rgba(198, 255, 61, 0.48)');
      coreGrad.addColorStop(0.5, 'rgba(198, 255, 61, 0.18)');
      coreGrad.addColorStop(1, 'rgba(198, 255, 61, 0)');
    }
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    animId = requestAnimationFrame(renderHero3D);
  }

  // IntersectionObserver to pause rendering when not in viewport (saves mobile battery & GPU)
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animId) {
          animId = requestAnimationFrame(renderHero3D);
        }
      });
    }, { threshold: 0.05 });
    observer.observe(canvas);
  } else {
    animId = requestAnimationFrame(renderHero3D);
  }
}

/* --------------------------------------------------------------------------
   5. Contact Section 3D Rotating Earth Globe
   -------------------------------------------------------------------------- */
function initContactEarth3D() {
  const canvas = document.getElementById('contact-earth-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let animId = null;
  let isVisible = true;

  function updateDimensions() {
    if (!canvas.parentElement) return;
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      return;
    }
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = canvas.parentElement.offsetWidth;
    height = canvas.parentElement.offsetHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
  }

  updateDimensions();
  window.addEventListener('resize', updateDimensions);

  let rotY = 0;
  let rotX = 0.25;
  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => (isDragging = false));

  window.addEventListener('mousemove', (e) => {
    if (isDragging) {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      rotY += dx * 0.01;
      rotX += dy * 0.005;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    }
  });

  // Touch Drag Support for Mobile & Tablets
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      lastMouseX = e.touches[0].clientX;
      lastMouseY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => (isDragging = false), { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length === 1) {
      const dx = e.touches[0].clientX - lastMouseX;
      const dy = e.touches[0].clientY - lastMouseY;
      rotY += dx * 0.01;
      rotX += dy * 0.005;
      lastMouseX = e.touches[0].clientX;
      lastMouseY = e.touches[0].clientY;
    }
  }, { passive: true });

  function renderEarth() {
    if (!isVisible || window.innerWidth <= 768) {
      animId = null;
      return;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);
    if (!isDragging) {
      rotY += 0.007;
    }

    const globeRadius = Math.min(width, height) * 0.38;
    const cx = width / 2;
    const cy = height / 2;

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    // Atmosphere halo glow
    const halo = ctx.createRadialGradient(cx, cy, globeRadius * 0.8, cx, cy, globeRadius * 1.25);
    if (isLight) {
      halo.addColorStop(0, 'rgba(198, 255, 61, 0.35)');
      halo.addColorStop(0.5, 'rgba(77, 124, 15, 0.12)');
      halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
    } else {
      halo.addColorStop(0, 'rgba(198, 255, 61, 0.28)');
      halo.addColorStop(0.5, 'rgba(198, 255, 61, 0.1)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    }
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, globeRadius * 1.25, 0, Math.PI * 2);
    ctx.fill();

    // Earth Core
    const earthBase = ctx.createRadialGradient(cx - globeRadius * 0.3, cy - globeRadius * 0.3, 10, cx, cy, globeRadius);
    if (isLight) {
      earthBase.addColorStop(0, '#f8f6f0');
      earthBase.addColorStop(0.7, '#e5e0d5');
      earthBase.addColorStop(1, '#d1cbc0');
    } else {
      earthBase.addColorStop(0, '#181822');
      earthBase.addColorStop(0.7, '#0d0d14');
      earthBase.addColorStop(1, '#050508');
    }
    ctx.fillStyle = earthBase;
    ctx.beginPath();
    ctx.arc(cx, cy, globeRadius, 0, Math.PI * 2);
    ctx.fill();

    // Draw Longitude Lines
    for (let lng = 0; lng < Math.PI; lng += Math.PI / 8) {
      ctx.beginPath();
      for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += 0.1) {
        const x = globeRadius * Math.cos(lat) * Math.sin(lng + rotY);
        const z = globeRadius * Math.cos(lat) * Math.cos(lng + rotY);
        const y = globeRadius * Math.sin(lat);

        if (z > 0) {
          const px = cx + x;
          const py = cy + y * Math.cos(rotX) - z * Math.sin(rotX) * 0.3;
          if (lat === -Math.PI / 2) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
      ctx.strokeStyle = isLight ? 'rgba(77, 124, 15, 0.35)' : 'rgba(198, 255, 61, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Draw Latitude Lines
    for (let lat = -Math.PI / 3; lat <= Math.PI / 3; lat += Math.PI / 6) {
      ctx.beginPath();
      for (let lng = 0; lng <= Math.PI * 2; lng += 0.1) {
        const x = globeRadius * Math.cos(lat) * Math.sin(lng + rotY);
        const z = globeRadius * Math.cos(lat) * Math.cos(lng + rotY);
        const y = globeRadius * Math.sin(lat);

        if (z > 0) {
          const px = cx + x;
          const py = cy + y * Math.cos(rotX) - z * Math.sin(rotX) * 0.3;
          if (lng === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
      ctx.strokeStyle = isLight ? 'rgba(10, 10, 15, 0.2)' : 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Outer Rim Glow
    ctx.beginPath();
    ctx.arc(cx, cy, globeRadius, 0, Math.PI * 2);
    ctx.strokeStyle = isLight ? 'rgba(77, 124, 15, 0.7)' : 'rgba(198, 255, 61, 0.7)';
    ctx.lineWidth = 2;
    ctx.shadowColor = isLight ? '#4d7c0f' : '#c6ff3d';
    ctx.shadowBlur = 15;
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.restore();
    animId = requestAnimationFrame(renderEarth);
  }

  // IntersectionObserver to pause rendering when not in viewport (saves mobile battery & GPU)
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animId) {
          animId = requestAnimationFrame(renderEarth);
        }
      });
    }, { threshold: 0.05 });
    observer.observe(canvas);
  } else {
    animId = requestAnimationFrame(renderEarth);
  }
}

/* --------------------------------------------------------------------------
   6. Interactive 3D Tilt Cards (Mouse Parallax Tilt on Hover)
   -------------------------------------------------------------------------- */
function init3DTiltCards() {
  const cards = document.querySelectorAll('.overview-card-wrapper, .project-3d-card, .about-photo-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    });
  });
}

/* --------------------------------------------------------------------------
   7. Interactive System Architecture Explorer
   -------------------------------------------------------------------------- */
const architectureData = {
  cinebook: {
    nodes: {
      client: {
        title: 'Client Request & WebSocket',
        badge: 'Incoming Traffic',
        desc: 'Concurrent seat selection triggers a dual pathway: HTTP POST for immediate reservation attempt and persistent WebSocket connection via Socket.io for seat lock events.',
        code: `// Client WebSocket seat listener\nsocket.on("seat:locked", ({ seatId, userId, ttl }) => {\n  renderSeatState(seatId, "LOCKED", ttl);\n});`
      },
      gateway: {
        title: 'Node.js / Express API Gateway',
        badge: 'Rate Limiter & Validation',
        desc: 'Sanitizes input parameters (seatId, venueId, userJwt). Implements token bucket rate limiting to prevent spam attacks during high-demand movie drops.',
        code: `// Express Route Handler\nrouter.post("/api/v1/seats/:id/reserve", authMiddleware, async (req, res) => {\n  const { seatId } = req.params;\n  const lockAcquired = await redisLockService.acquire(seatId, req.user.id);\n  ...\n});`
      },
      redis: {
        title: 'Redis SET NX Atomic Lock Engine',
        badge: 'Distributed Concurrency',
        desc: 'Uses Redis SET NX PX (set if not exists with millisecond TTL). Guarantees strict linearizability across 100+ simultaneous requests for the exact same seat, eliminating double booking.',
        code: `// Atomic lock with 600-second TTL\nconst result = await redis.set(\n  \`lock:seat:\${seatId}\`,\n  userId,\n  "NX",\n  "EX",\n  600\n);\nif (!result) throw new SeatAlreadyReservedError();`
      },
      postgres: {
        title: 'PostgreSQL Relational Storage',
        badge: 'ACID Transaction DB',
        desc: 'Once payment webhook succeeds, commits permanent ticket row inside an ACID transaction with foreign key constraints. Relieves database from handling seat lock contention.',
        code: `BEGIN;\nUPDATE seats SET status = 'SOLD', booked_by = $1 WHERE id = $2;\nINSERT INTO bookings (seat_id, user_id, amount) VALUES ($2, $1, $3);\nCOMMIT;`
      },
      websocket: {
        title: 'Socket.io Cluster Broadcaster',
        badge: 'Real-Time Sync (<100ms)',
        desc: 'Broadcasting engine publishes state change across client nodes. Syncs state to under 100ms latency, updating user screens in real time without polling.',
        code: `// Real-time broadcast to room\nio.to(\`auditorium:\${venueId}\`).emit("seat:state_change", {\n  seatId,\n  status: "LOCKED",\n  expiresIn: 600\n});`
      }
    }
  },
  cctv: {
    nodes: {
      rtsp: {
        title: 'Building NVR (15+ Cameras)',
        badge: 'Video Ingestion',
        desc: 'Building Network Video Recorder feeds multiple H.264/H.265 RTSP streams. To prevent bandwidth saturation, inference worker requests the secondary low-resolution sub-stream (480p) instead of 4K main streams.',
        code: `// RTSP Sub-stream URI configuration\nrtsp://admin:pass@192.168.1.120:554/Streaming/Channels/102\n// Channels/102 is the low-bitrate sub-stream for computer vision`
      },
      fastapi: {
        title: 'Python / FastAPI Inference Worker',
        badge: 'Async Pipeline',
        desc: 'Runs on an on-premise edge machine adjacent to the NVR. Captures frames asynchronously using OpenCV with frame-skipping logic to maintain real-time frame rates under high camera load.',
        code: `@app.on_event("startup")\nasync def spawn_camera_workers():\n  for cam_id, stream_url in CAMERAS.items():\n    asyncio.create_task(run_rtsp_tracker(cam_id, stream_url))`
      },
      yolo: {
        title: 'YOLOv8 Edge Detection',
        badge: 'Object Detection',
        desc: 'Customized YOLOv8 nano/small model fine-tuned for human detection. Processes sub-stream frames with high accuracy and minimal GPU/CPU overhead on local hardware.',
        code: `results = yolo_model.predict(\n  source=frame,\n  classes=[0], // Class 0 = Person\n  conf=0.45,\n  imgsz=640,\n  verbose=False\n)`
      },
      bytetrack: {
        title: 'ByteTrack Multi-Object Tracker',
        badge: 'Trajectory Association',
        desc: 'Maintains consistent IDs across frames even during brief occlusions or people crossing paths, enabling accurate headcount and dwell-time metrics.',
        code: `online_targets = tracker.update(\n  output_results=detections,\n  img_info=frame.shape,\n  img_size=frame.shape\n)`
      },
      netbird: {
        title: 'NetBird Private Mesh VPN Tunnel',
        badge: 'Zero-Trust Secure Access',
        desc: 'Eliminates open ports and port-forwarding on the building router. Creates an encrypted WireGuard peer-to-peer overlay tunnel connecting the edge machine directly to central monitoring.',
        code: `# NetBird WireGuard secure peer overlay\nnetbird up --setup-key \${NETBIRD_SETUP_KEY}\n# Connects private 100.x.x.x mesh network without exposed ports`
      }
    }
  },
  aahar: {
    nodes: {
      nextjs: {
        title: 'Next.js 15 Client & App Router',
        badge: 'Client UI + SWR',
        desc: 'Built on the Next.js 15 App Router with interactive "use client" views powered by SWR data fetching against Next.js API Route Handlers, protected by custom jose JWT HTTP-only cookie RBAC middleware.',
        code: `// app/(app)/raw-materials/page.tsx\n"use client";\nimport useSWR from "swr";\nimport { fetcher } from "@/lib/format";\n\nexport default function RawMaterialsPage() {\n  const { data, mutate } = useSWR("/api/raw-materials", fetcher);\n  return <InventoryLedgerTable items={data?.items ?? []} onRefresh={mutate} />;\n}`
      },
      rbac: {
        title: 'RBAC Permission Middleware',
        badge: 'Security & Access Control',
        desc: 'Granular role-based middleware guarding inventory adjustments, supplier pricing, and invoice approvals across Owner, Admin, Manager, and Warehouse Operator roles.',
        code: `export async function middleware(req: NextRequest) {\n  const token = await getToken({ req });\n  const hasAccess = checkPermission(token?.role, req.nextUrl.pathname);\n  if (!hasAccess) return NextResponse.redirect(new URL("/unauthorized", req.url));\n}`
      },
      inventory: {
        title: 'Automated Inventory & Ledger Engine',
        badge: 'State Machine & Auditing',
        desc: 'Handles material intake, dispatch deductions, and automated reorder alerts with atomic document updates in MongoDB to prevent negative inventory balances.',
        code: `await InventoryModel.updateOne(\n  { sku: itemSku, currentStock: { $gte: quantity } },\n  { $inc: { currentStock: -quantity }, $push: { logs: auditEntry } }\n);`
      },
      invoicing: {
        title: 'Invoicing & Automated Payment Flows',
        badge: 'Financial Pipeline',
        desc: 'Generates GST-compliant invoices, coordinates multi-stage approval, and triggers webhook payment reconciliation with PDF export.',
        code: `const invoice = await generateInvoicePDF({\n  orderId,\n  taxBreakup: calculateGst(items),\n  clientBillingDetails\n});\nawait sendInvoiceEmail(invoice.url);`
      },
      mongodb: {
        title: 'MongoDB Production Cluster',
        badge: 'Document Store & Indexing',
        desc: 'Optimized schema with compound indexes on { organizationId, createdAt } and { sku, warehouseId } for sub-millisecond query response on thousands of SKU records.',
        code: `InventorySchema.index({ organizationId: 1, sku: 1 }, { unique: true });\nInvoiceSchema.index({ status: 1, dueDate: 1 });`
      }
    }
  }
};

function initArchitectureExplorer() {
  const tabBtns = document.querySelectorAll('.arch-tab-btn');
  const tabPanels = document.querySelectorAll('.arch-tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetArch = btn.getAttribute('data-arch');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const activePanel = document.getElementById(`arch-${targetArch}`);
      if (activePanel) {
        activePanel.classList.add('active');
      }
    });
  });

  document.querySelectorAll('.arch-node').forEach(node => {
    node.addEventListener('click', () => {
      const archKey = node.getAttribute('data-arch-key');
      const nodeKey = node.getAttribute('data-node-key');

      const parentPipeline = node.closest('.arch-tab-content');
      parentPipeline.querySelectorAll('.arch-node').forEach(n => n.classList.remove('selected'));
      node.classList.add('selected');

      const data = architectureData[archKey]?.nodes[nodeKey];
      if (data) {
        const inspector = parentPipeline.querySelector('.arch-inspector-box');
        if (inspector) {
          inspector.querySelector('.inspector-node-title').textContent = data.title;
          inspector.querySelector('.inspector-tag').textContent = data.badge;
          inspector.querySelector('.inspector-desc').textContent = data.desc;
          inspector.querySelector('.inspector-code').textContent = data.code;
        }
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. Project Filtering Logic
   -------------------------------------------------------------------------- */
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = Array.from(document.querySelectorAll('.editorial-project-card'));
  const viewport = document.getElementById('projects-pin-wrapper');
  const track = document.getElementById('projects-horizontal-track');
  const prevBtn = document.getElementById('projects-prev-btn');
  const nextBtn = document.getElementById('projects-next-btn');
  const dotsContainer = document.getElementById('projects-dots');
  const switcherContainer = document.getElementById('projects-switcher-strip');

  if (!viewport || !track || !projectCards.length) return;

  let activeCards = [...projectCards];
  let currentIndex = 0;

  function getSlideStep() {
    const gapVal = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0') || 0;
    return viewport.clientWidth + gapVal;
  }

  function renderDots() {
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      activeCards.forEach((card, idx) => {
        const dot = document.createElement('button');
        dot.className = `project-dot-btn${idx === currentIndex ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Show project ${idx + 1}`);
        dot.addEventListener('click', () => goToCard(idx));
        dotsContainer.appendChild(dot);
      });
    }

    if (switcherContainer) {
      switcherContainer.innerHTML = '';
      activeCards.forEach((card, idx) => {
        const title = card.querySelector('.project-title')?.textContent?.trim() || `Project ${idx + 1}`;
        const hasVideo = card.dataset.hasVideo === 'true';
        const pill = document.createElement('button');
        pill.className = `project-switch-pill${idx === currentIndex ? ' active' : ''}`;
        pill.type = 'button';
        pill.innerHTML = `<span class="switch-num">${String(idx + 1).padStart(2, '0')}</span><span class="switch-name">${title}</span>${hasVideo ? '<span class="switch-video-dot" title="Includes video explainer">▶</span>' : ''}`;
        pill.addEventListener('click', () => goToCard(idx));
        switcherContainer.appendChild(pill);
      });
    }
  }

  function goToCard(idx) {
    if (!activeCards.length) return;
    currentIndex = Math.max(0, Math.min(activeCards.length - 1, idx));
    const offset = currentIndex * getSlideStep();
    track.style.transform = `translateX(-${offset}px)`;

    activeCards.forEach((card, i) => {
      card.classList.toggle('is-active-card', i === currentIndex);
    });

    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= activeCards.length - 1;

    if (dotsContainer) {
      dotsContainer.querySelectorAll('.project-dot-btn').forEach((d, i) => {
        d.classList.toggle('active', i === currentIndex);
      });
    }

    if (switcherContainer) {
      switcherContainer.querySelectorAll('.project-switch-pill').forEach((p, i) => {
        p.classList.toggle('active', i === currentIndex);
      });
    }
  }

  // Click peeking adjacent card to bring it into focus
  projectCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button, a, .project-img-wrapper')) return;
      const idx = activeCards.indexOf(card);
      if (idx !== -1 && idx !== currentIndex) {
        goToCard(idx);
      }
    });
  });

  window.addEventListener('resize', () => {
    const offset = currentIndex * getSlideStep();
    track.style.transform = `translateX(-${offset}px)`;
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      activeCards = [];
      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'grid';
          activeCards.push(card);
        } else {
          card.style.display = 'none';
          card.classList.remove('is-active-card');
        }
      });

      currentIndex = 0;
      renderDots();
      goToCard(0);
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => goToCard(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToCard(currentIndex + 1));

  // Touch, Mouse Drag & Trackpad Wheel Swipe Gestures
  const deckStage = viewport.closest('.projects-deck-stage') || viewport;
  let startX = 0;
  let startY = 0;
  let deltaX = 0;
  let isSwiping = false;
  let didSwipe = false;
  let swipeAxis = null; // 'x' | 'y' | null

  function startSwipe(clientX, clientY, target) {
    if (target.closest('button, a, input, textarea')) return;
    isSwiping = true;
    didSwipe = false;
    swipeAxis = null;
    startX = clientX;
    startY = clientY;
    deltaX = 0;
  }

  function moveSwipe(clientX, clientY, nativeEvent) {
    if (!isSwiping) return;
    const dx = clientX - startX;
    const dy = clientY - startY;

    if (!swipeAxis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      swipeAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      if (swipeAxis === 'y') {
        isSwiping = false;
        viewport.classList.remove('is-dragging');
        goToCard(currentIndex);
        return;
      }
      viewport.classList.add('is-dragging');
    }

    if (swipeAxis !== 'x') return;
    if (nativeEvent && nativeEvent.cancelable) nativeEvent.preventDefault();
    deltaX = dx;
    if (Math.abs(deltaX) > 10) didSwipe = true;
    const baseOffset = -currentIndex * getSlideStep();
    track.style.transform = `translateX(${baseOffset + deltaX}px)`;
  }

  function endSwipe() {
    if (!isSwiping) return;
    isSwiping = false;
    swipeAxis = null;
    viewport.classList.remove('is-dragging');

    if (deltaX < -45 && currentIndex < activeCards.length - 1) {
      goToCard(currentIndex + 1);
    } else if (deltaX > 45 && currentIndex > 0) {
      goToCard(currentIndex - 1);
    } else {
      goToCard(currentIndex);
    }
    deltaX = 0;
    if (didSwipe) {
      setTimeout(() => { didSwipe = false; }, 60);
    }
  }

  // Prevent native image/link ghost-dragging inside the deck
  deckStage.addEventListener('dragstart', (e) => e.preventDefault());

  deckStage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) startSwipe(e.touches[0].clientX, e.touches[0].clientY, e.target);
  }, { passive: true });
  deckStage.addEventListener('touchmove', (e) => {
    if (isSwiping && e.touches.length === 1) moveSwipe(e.touches[0].clientX, e.touches[0].clientY, e);
  }, { passive: false });
  deckStage.addEventListener('touchend', endSwipe);
  deckStage.addEventListener('touchcancel', endSwipe);

  deckStage.addEventListener('mousedown', (e) => {
    if (e.button === 0) startSwipe(e.clientX, e.clientY, e.target);
  });
  window.addEventListener('mousemove', (e) => moveSwipe(e.clientX, e.clientY, e));
  window.addEventListener('mouseup', endSwipe);

  // Trackpad two-finger horizontal swipe (wheel deltaX)
  let wheelAccum = 0;
  let wheelLockUntil = 0;
  deckStage.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 3) return;
    e.preventDefault();
    const now = Date.now();
    if (now < wheelLockUntil) return;
    wheelAccum += e.deltaX;
    if (Math.abs(wheelAccum) >= 42) {
      if (wheelAccum > 0 && currentIndex < activeCards.length - 1) {
        goToCard(currentIndex + 1);
      } else if (wheelAccum < 0 && currentIndex > 0) {
        goToCard(currentIndex - 1);
      }
      wheelAccum = 0;
      wheelLockUntil = now + 420;
    }
  }, { passive: false });

  viewport.addEventListener('click', (e) => {
    if (didSwipe) {
      e.stopPropagation();
      e.preventDefault();
      didSwipe = false;
    }
  }, true);

  renderDots();
  goToCard(0);
}

/* --------------------------------------------------------------------------
   9. Developer Terminal Emulator
   -------------------------------------------------------------------------- */
function initTerminal() {
  const overlay = document.querySelector('.terminal-modal-overlay');
  const toggleBtns = document.querySelectorAll('.btn-terminal-toggle');
  const closeBtns = document.querySelectorAll('.terminal-close-btn');
  const terminalInput = document.getElementById('terminal-cli-input');
  const terminalOutput = document.getElementById('terminal-cli-output');
  const quickChips = document.querySelectorAll('.term-chip');

  if (!overlay || !terminalInput || !terminalOutput) return;

  const commandHistory = [];
  let historyIndex = -1;

  function openTerminal() {
    overlay.classList.add('open');
    terminalInput.focus();
  }

  function closeTerminal() {
    overlay.classList.remove('open');
  }

  toggleBtns.forEach(btn => btn.addEventListener('click', openTerminal));
  closeBtns.forEach(btn => btn.addEventListener('click', closeTerminal));

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeTerminal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeTerminal();
    }
  });

  quickChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) executeCommand(cmd);
    });
  });

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = terminalInput.value.trim();
      if (cmd) {
        commandHistory.push(cmd);
        historyIndex = commandHistory.length;
        executeCommand(cmd);
        terminalInput.value = '';
      }
    } else if (e.key === 'ArrowUp') {
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = '';
      }
    }
  });

  function executeCommand(rawCmd) {
    const cmd = rawCmd.toLowerCase().trim();
    printLine(`<span style="color:#915eff">sarvesh@sfit-mumbai:~$</span> ${escapeHtml(rawCmd)}`);

    switch (cmd) {
      case 'help':
        printLine(`
Available commands:
  <span style="color:#915eff">about</span>         - Engineering bio and background
  <span style="color:#915eff">skills</span>        - Technical skills matrix & tools
  <span style="color:#915eff">projects</span>      - Real-world production & systems builds
  <span style="color:#915eff">experience</span>    - AutoWhat internship & SFIT education
  <span style="color:#915eff">architecture</span>  - Redis atomic locks & edge AI RTSP pipelines
  <span style="color:#915eff">contact</span>       - Email & GitHub links
  <span style="color:#915eff">resume</span>        - Full resume details & credentials
  <span style="color:#915eff">theme</span>         - Toggle light / dark theme mode
  <span style="color:#915eff">clear</span>         - Clear terminal screen
  <span style="color:#915eff">exit</span>          - Close terminal
        `);
        break;

      case 'theme':
      case 'theme light':
      case 'theme dark':
      case 'mode': {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        let targetTheme = currentTheme === 'light' ? 'dark' : 'light';
        if (cmd === 'theme light') targetTheme = 'light';
        if (cmd === 'theme dark') targetTheme = 'dark';
        if (window.__setPortfolioTheme) {
          window.__setPortfolioTheme(targetTheme);
        } else {
          document.documentElement.setAttribute('data-theme', targetTheme);
          localStorage.setItem('portfolio-theme', targetTheme);
        }
        printLine(`<span style="color:#10b981">✓ Switched to ${targetTheme.toUpperCase()} mode.</span>`);
        break;
      }

      case 'about':
        printLine(`
<span style="color:#915eff; font-weight:700">Sarvesh Wadkar</span>
Full-Stack Developer (Next.js, Node, AI) · Recent Graduate (Class of 2026) from SFIT Mumbai.
Currently an on-site Full Stack Developer Intern at AutoWhat building Next.js 15 enterprise ERPs (Aahar) and Python/FastAPI computer vision workers processing live RTSP streams with YOLOv8 & ByteTrack.
        `);
        break;

      case 'skills':
        printLine(`
<span style="color:#915eff; font-weight:700">TECHNICAL SKILLS:</span>
• <span style="color:#c4b5fd">Languages:</span> TypeScript, JavaScript, Python, Java, SQL, HTML5, CSS3
• <span style="color:#c4b5fd">Frontend:</span> Next.js 15, React.js, Streamlit, Three.js 3D, Responsive UI
• <span style="color:#c4b5fd">Backend & Real-Time:</span> Node.js, Express.js, Socket.io, FastAPI (Python)
• <span style="color:#c4b5fd">Databases:</span> MongoDB, PostgreSQL, MySQL, Redis (Atomic Locks & TTL)
• <span style="color:#c4b5fd">AI & Computer Vision:</span> YOLOv8, ByteTrack, OpenCV, HuggingFace Transformers
• <span style="color:#c4b5fd">DevOps & Tools:</span> Docker, Docker Compose, Git, GitHub Actions, NetBird VPN
        `);
        break;

      case 'projects':
        printLine(`
<span style="color:#915eff; font-weight:700">FEATURED PROJECTS:</span>
1. <span style="color:#c4b5fd">Wearby:</span> Mobile-first boutique PWA (Next.js, TypeScript, MongoDB, NextAuth, Cloudinary, Zod + rate limiter).
2. <span style="color:#c4b5fd">CineBook:</span> Distributed seat reservation engine (Redis SET NX, Socket.io &lt;100ms sync, Docker Compose).
3. <span style="color:#c4b5fd">AI CCTV Edge Worker:</span> Python/FastAPI worker reading RTSP sub-streams from NVR, scaling to 15+ cameras.
4. <span style="color:#c4b5fd">Aahar ERP:</span> Next.js 15 manufacturing & distribution ERP with RBAC & automated ledger.
5. <span style="color:#c4b5fd">Verif-Ai:</span> LLM hallucination detection using HuggingFace cross-encoder NLI models.
6. <span style="color:#c4b5fd">WanderLust:</span> MVC full-stack rental platform with automated Render GitHub CI releases.
        `);
        break;

      case 'experience':
        printLine(`
<span style="color:#915eff; font-weight:700">EXPERIENCE & INTERNSHIP:</span>
• <span style="color:#c4b5fd">Full Stack Developer Intern (On-Site)</span> | AutoWhat (1st Sep 2026 – Present)
  - Next.js 15, TypeScript, MongoDB: Building Aahar manufacturing ERP with RBAC & payment flows.
  - Python/FastAPI: Built AI CCTV people-detection worker reading live RTSP feeds with YOLOv8 & ByteTrack.
  - Edge Architecture: On-premise sub-stream inference connected via private NetBird VPN.
        `);
        break;

      case 'architecture':
        printLine(`
<span style="color:#915eff; font-weight:700">SYSTEM ARCHITECTURE HIGHLIGHTS:</span>
• <span style="color:#34d399">Redis SET NX Atomic Locking:</span> Eliminates double-booking across 100+ concurrent requests with TTL auto-release.
• <span style="color:#34d399">RTSP Sub-stream Edge Processing:</span> Processes low-bitrate 480p streams directly on-premise without saturating network bandwidth.
• <span style="color:#34d399">NetBird VPN Mesh:</span> Encrypted WireGuard overlay tunnel eliminates open internet ports on IP cameras.
        `);
        break;

      case 'contact':
        printLine(`
<span style="color:#915eff; font-weight:700">CONTACT INFO:</span>
• Email: <a href="mailto:sarveshwadkar33@gmail.com" style="color:#c4b5fd;text-decoration:underline;">sarveshwadkar33@gmail.com</a>
• GitHub: <a href="https://github.com/Draken970" target="_blank" style="color:#c4b5fd;text-decoration:underline;">github.com/Draken970</a>
• Location: Mumbai, Maharashtra, India
        `);
        break;

      case 'resume':
        printLine(`
<span style="color:#915eff; font-weight:700">RESUME & CREDENTIALS:</span>
• <a href="https://drive.google.com/file/d/1qFfu6h2u5PW1labs4fXguyec_NDWWVK8/view?usp=sharing" target="_blank" style="color:#ffffff; text-decoration:underline; font-weight:700;">Open Resume on Google Drive (PDF) ↗</a>
• Education: Recent Graduate (Class of 2026) · SFIT Mumbai
• Experience: On-Site Full Stack Developer Intern at AutoWhat (1st Sep 2026 – Present)
• Certifications: Full-Stack Web Development (MERN) & Java DSA — Apna College
        `);
        break;

      case 'clear':
        terminalOutput.innerHTML = '';
        return;

      case 'exit':
        closeTerminal();
        return;

      default:
        printLine(`<span style="color:#f43f5e">Command not recognized: '${escapeHtml(cmd)}'. Type <span style="color:#915eff">'help'</span> for list of commands.</span>`);
        break;
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function printLine(html) {
    const div = document.createElement('div');
    div.style.marginBottom = '0.6rem';
    div.innerHTML = html;
    terminalOutput.appendChild(div);
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}

/* --------------------------------------------------------------------------
   10. Copy to Clipboard
   -------------------------------------------------------------------------- */
function initCopyButtons() {
  const copyBtns = document.querySelectorAll('.btn-copy');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`Copied to clipboard: ${textToCopy}`);
        const originalText = btn.innerHTML;
        btn.innerHTML = `✓ Copied`;
        setTimeout(() => {
          btn.innerHTML = originalText;
        }, 2000);
      } catch (err) {
        showToast(`Copy failed. Please copy manually.`);
      }
    });
  });
}

function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>✨</span> <span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* --------------------------------------------------------------------------
   11. Contact Form Logic
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('btn-contact-submit');
  const statusBox = document.getElementById('form-status');
  if (!form) return;

  function showStatus(msg, type) {
    if (!statusBox) return;
    statusBox.textContent = msg;
    statusBox.className = `form-status-box ${type}`;
    statusBox.style.display = 'block';
  }

  function hideStatus() {
    if (!statusBox) return;
    statusBox.style.display = 'none';
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');

    const name = nameInput?.value.trim();
    const email = emailInput?.value.trim();
    const message = messageInput?.value.trim();

    if (!name || !email || !message) {
      showStatus('Please fill in all fields before sending.', 'error');
      return;
    }

    // Set Loading State
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span>Sending Message...</span>
        <svg class="form-spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor"></path>
        </svg>
      `;
    }
    hideStatus();

    try {
      const response = await fetch('https://formsubmit.co/ajax/sarveshwadkar33@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: `[Portfolio Direct Message] from ${name}`,
          _captcha: 'false',
          _template: 'table'
        })
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok || result.success === 'true') {
        showStatus('✓ Message sent successfully! Delivered straight to Sarvesh Wadkar\'s inbox.', 'success');
        showToast('✓ Message sent directly to inbox!');
        form.reset();
      } else if (result.message && result.message.toLowerCase().includes('activation')) {
        showStatus('✓ Activation Notice: FormSubmit sent a 1-click confirmation link to sarveshwadkar33@gmail.com. Once confirmed, all messages arrive automatically!', 'info');
        showToast('Check email for 1-click activation!');
        form.reset();
      } else {
        throw new Error(result.message || 'Direct delivery request failed');
      }
    } catch (err) {
      console.warn('Direct delivery error, falling back to mailto:', err);
      showStatus('Notice: Direct API unavailable. Opening default email client fallback...', 'error');

      const mailtoUri = `mailto:sarveshwadkar33@gmail.com?subject=${encodeURIComponent(
        `[Portfolio Inquiry] from ${name}`
      )}&body=${encodeURIComponent(
        `Hi Sarvesh,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nSent via 3D Portfolio`
      )}`;

      window.location.href = mailtoUri;
      showToast('Opening default email client...');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <span>Send Message</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        `;
      }
    }
  });
}

/* --------------------------------------------------------------------------
   12. Resume Modal
   -------------------------------------------------------------------------- */
function initResumeModal() {
  const modalOverlay = document.getElementById('resume-modal');
  const openBtns = document.querySelectorAll('.btn-resume-modal');
  const closeBtn = document.getElementById('close-resume-modal');

  if (!modalOverlay) return;

  function openModal(e) {
    if (e && e.preventDefault) e.preventDefault();
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Resume links redirect directly to Google Drive; keep modal close handlers intact
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   13. Smooth Scroll Helper
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      if (targetEl) {
        e.preventDefault();
        if (window.__lenis) {
          window.__lenis.scrollTo(targetEl, { offset: -40 });
        } else {
          targetEl.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}

/* --------------------------------------------------------------------------
   14. Engineering Impact Metrics Counter (Animated Roll-Up)
   -------------------------------------------------------------------------- */
function initMetricsCounter() {
  const metricCards = document.querySelectorAll('.metric-card');
  if (!metricCards.length) return;

  function triggerCount(card) {
    const numEl = card.querySelector('.metric-number');
    if (numEl && !numEl.classList.contains('counted')) {
      numEl.classList.add('counted');
      animateCount(numEl);
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          triggerCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '80px 0px 80px 0px' });

    metricCards.forEach(card => observer.observe(card));
  } else {
    metricCards.forEach(card => triggerCount(card));
  }

  // Immediately trigger for cards already visible in viewport on page load
  metricCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      triggerCount(card);
    }
  });

  function animateCount(el) {
    const target = parseFloat(el.getAttribute('data-target')) || 0;
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1600;
    const startTime = performance.now();
    const isDecimal = suffix.includes('.9%');

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(ease * target);

      if (isDecimal) {
        const decVal = (ease * 99.9).toFixed(1);
        el.textContent = `${prefix}${decVal}%`;
      } else {
        el.textContent = `${prefix}${current}${suffix}`;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        if (isDecimal) {
          el.textContent = `${prefix}99.9%`;
        } else {
          el.textContent = `${prefix}${target}${suffix}`;
        }
        if (window.playPortfolioSFX) window.playPortfolioSFX('tick');
      }
    }
    requestAnimationFrame(update);
  }
}

/* --------------------------------------------------------------------------
   15. Architecture Case Study Deep Dive Modals
   -------------------------------------------------------------------------- */
function initCaseStudyModal() {
  const modal = document.getElementById('case-study-modal');
  const titleEl = document.getElementById('case-study-title');
  const bodyEl = document.getElementById('case-study-body');
  const closeBtn = document.getElementById('close-case-study-modal');
  const openBtns = document.querySelectorAll('.btn-case-study');

  if (!modal || !titleEl || !bodyEl) return;

  const studies = {
    wearby: {
      title: 'Wearby — Mobile-First Boutique PWA & Commerce Engine',
      content: `
        <div class="case-study-metric-banner">
          🚀 <strong>Impact Summary:</strong> Mobile-first PWA with 3-role RBAC (shopper, owner, admin) · Size-wise stock &amp; one-tap sales · WhatsApp enquiry inbox with Web Push alerts · Audited &amp; Zod-validated APIs.
        </div>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">1. The Core Engineering Challenge</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Independent clothing boutiques struggle with fragmented workflows: customers browse on WhatsApp or Instagram DMs asking repetitive size/price questions, while shop owners track size-wise inventory and daily margins in paper notebooks or spreadsheets without mobile-first tooling.
        </p>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">2. 3-Role RBAC, Size-Wise Stock &amp; WhatsApp Inbox</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Built on Next.js, TypeScript, and MongoDB with strict Zod request validation and response field whitelisting so sensitive owner profit margins are never leaked to shopper payloads:
        </p>
        <pre style="background:#0a0a0a; border:1px solid var(--border-subtle); padding:1rem; border-radius:6px; font-family:var(--font-mono); font-size:0.8rem; color:#a78bfa; overflow-x:auto;">
// Zod schema + atomic size-wise stock decrement on one-tap sale
const SaleSchema = z.object({ productId: z.string(), size: z.enum(["S","M","L","XL"]), qty: z.number().int().positive() });
const updated = await Product.findOneAndUpdate(
  { _id: productId, ownerId: session.user.id, [\`sizes.\${size}\`]: { $gte: qty } },
  { $inc: { [\`sizes.\${size}\`]: -qty } },
  { new: true }
);</pre>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">3. Real-Time Alerts &amp; Security Hardening</h4>
        <ul style="color:var(--text-secondary); font-size:0.875rem; line-height:1.6; list-style-type:disc; padding-left:1.25rem;">
          <li><strong>Web Push Enquiry Alerts:</strong> Shopper enquiries route into a structured WhatsApp-ready inbox and trigger instant PWA Web Push notifications to the boutique owner.</li>
          <li><strong>Security Audit &amp; Rate Limiting:</strong> Patched unauthenticated routes uncovered during a self-run security audit, added ownership guards on every mutation, and applied distributed rate limiting.</li>
          <li><strong>Media &amp; Auth Pipeline:</strong> NextAuth session handling paired with Cloudinary responsive garment image transformations.</li>
        </ul>
      `
    },
    cinebook: {
      title: 'CineBook — High-Concurrency Ticket Reservation Engine',
      content: `
        <div class="case-study-metric-banner">
          🚀 <strong>Impact Summary:</strong> Zero double-bookings across 250 virtual user Artillery load tests · 48ms p95 lock acquisition latency · Sub-100ms multi-client WebSocket synchronization.
        </div>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">1. The Core Engineering Challenge</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          In high-demand ticket sales, multiple users attempt to reserve the same seat within milliseconds of each other. Relying on traditional relational database row locks causes connection pool exhaustion, slow response spikes, and race conditions that result in catastrophic double-bookings.
        </p>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">2. Distributed Locking via Redis SET NX</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Instead of holding database transactions, the ingress API uses Redis atomic operations:
        </p>
        <pre style="background:#0a0a0a; border:1px solid var(--border-subtle); padding:1rem; border-radius:6px; font-family:var(--font-mono); font-size:0.8rem; color:#a78bfa; overflow-x:auto;">
// Single atomic round-trip: lock acquired only if NOT exists
const lockAcquired = await redis.set(\`lock:seat:\${seatId}\`, userId, 'NX', 'EX', 30);
if (!lockAcquired) {
  return res.status(409).json({ error: 'Seat currently reserved by another patron' });
}
// Broadcast instant lock state to other viewers via Socket.io Pub/Sub
io.emit('seat:locked', { seatId, userId });</pre>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">3. Key Tradeoffs &amp; Safeguards</h4>
        <ul style="color:var(--text-secondary); font-size:0.875rem; line-height:1.6; list-style-type:disc; padding-left:1.25rem;">
          <li><strong>Auto-Expiring TTL (30s):</strong> Prevents orphaned locks if a user abruptly drops connection or closes their browser before checkout.</li>
          <li><strong>Optimistic Concurrency at DB:</strong> PostgreSQL enforces a unique constraint on <code>(showing_id, seat_id)</code> as a final hard transactional safety net.</li>
          <li><strong>Containerization:</strong> Orchestrated with Docker Compose for seamless isolated deployments of Node.js, PostgreSQL, and Redis.</li>
        </ul>
      `
    },
    aicctv: {
      title: 'AI CCTV Edge Worker — Live Production YOLOv8 & ByteTrack Pipeline',
      content: `
        <div class="case-study-metric-banner">
          🚀 <strong>Live in Production:</strong> 54 FPS edge throughput · 18.4ms per-frame inference · 78.4% bandwidth reduction · Running on-site across 15+ feeds over NetBird WireGuard mesh with zero open inbound ports.
        </div>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">1. The Core Engineering Challenge</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Streaming 15+ 4K camera feeds over WAN to cloud GPUs consumes immense uplink bandwidth (16+ Mbps per camera), incurs prohibitive cloud compute bills, and introduces latency unacceptable for live security alerting.
        </p>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">2. Dual-Stream RTSP Ingestion Architecture</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Deployed on-site alongside the physical NVR using Python and FastAPI. The pipeline splits video duties so archival quality never competes with real-time AI inference:
        </p>
        <ul style="color:var(--text-secondary); font-size:0.875rem; line-height:1.6; list-style-type:disc; padding-left:1.25rem;">
          <li><strong>Primary 4K Stream:</strong> Recorded continuously to local hard disks inside the NVR without processing overhead.</li>
          <li><strong>Sub-stream (480p / D1 @ 1.2 Mbps):</strong> Ingested into OpenCV/FFmpeg frames, processed through FP16 YOLOv8n object detection at 54 FPS (18.4ms per frame).</li>
        </ul>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">3. Identity Persistence &amp; Zero-Trust Networking</h4>
        <ul style="color:var(--text-secondary); font-size:0.875rem; line-height:1.6; list-style-type:disc; padding-left:1.25rem;">
          <li><strong>ByteTrack Tracking:</strong> Employs Kalman filters and Hungarian matching to retain track IDs even when people are briefly occluded behind pillars.</li>
          <li><strong>NetBird Mesh Tunnel:</strong> Operates entirely behind NAT/firewall without port forwarding or public static IPs, safeguarding the facility from intrusion.</li>
        </ul>
      `
    },
    aahar: {
      title: 'Aahar ERP — Live Production Manufacturing & Distribution Platform',
      content: `
        <div class="case-study-metric-banner">
          🚀 <strong>Live in Production:</strong> 99.9% production reliability · Order dispatch time reduced from 4 hours to 12 minutes · Multi-warehouse RBAC with automated invoicing.
        </div>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">1. The Core Engineering Challenge</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Actively managing real-world food and agricultural manufacturing across disparate warehouses previously suffered from inventory sync drift, accidental negative stock allocations, and sluggish manual invoice reconciliation.
        </p>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">2. Next.js 15 App Router, SWR &amp; Atomic MongoDB Guards</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Interactive <code>"use client"</code> dashboards powered by SWR data fetching against Next.js API Route Handlers, protected by custom <code>jose</code> JWT HTTP-only cookie RBAC middleware and atomic MongoDB inventory updates:
        </p>
        <pre style="background:#0a0a0a; border:1px solid var(--border-subtle); padding:1rem; border-radius:6px; font-family:var(--font-mono); font-size:0.8rem; color:#a78bfa; overflow-x:auto;">
// Atomic decrement guarded by available stock condition
const result = await Inventory.updateOne(
  { _id: itemId, stock: { $gte: requestedQty } },
  { $inc: { stock: -requestedQty }, $set: { updatedAt: new Date() } }
);
if (result.matchedCount === 0) {
  throw new Error('Insufficient inventory available for requested quantity');
}</pre>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">3. Production Architecture Highlights</h4>
        <ul style="color:var(--text-secondary); font-size:0.875rem; line-height:1.6; list-style-type:disc; padding-left:1.25rem;">
          <li><strong>Custom JWT RBAC Middleware:</strong> HTTP-only <code>jose</code> token verification isolating Admins, Managers, Dispatch Drivers, and Sales Reps across warehouse operations.</li>
          <li><strong>Automated PDF Invoicing:</strong> Invoices and delivery manifests generated synchronously upon order confirmation with double-entry ledger updates.</li>
        </ul>
      `
    },
    verifai: {
      title: 'Verif-Ai — LLM Hallucination Detection Engine',
      content: `
        <div class="case-study-metric-banner">
          🚀 <strong>Impact Summary:</strong> Claim-level NLI verification · Cross-examines LLM outputs against ground-truth source documents using HuggingFace Cross-Encoder models.
        </div>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">1. The Core Engineering Challenge</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Large Language Models frequently produce fluent but factually ungrounded claims when summarizing or answering questions over private documents, making single-score similarity checks insufficient to catch subtle contradictions.
        </p>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">2. Atomic Claim Decomposition &amp; Cross-Encoder NLI</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Decomposes generated responses into individual verifiable statements and pairs each claim with retrieved ground-truth passages for Natural Language Inference scoring:
        </p>
        <pre style="background:#0a0a0a; border:1px solid var(--border-subtle); padding:1rem; border-radius:6px; font-family:var(--font-mono); font-size:0.8rem; color:#a78bfa; overflow-x:auto;">
from sentence_transformers import CrossEncoder
nli = CrossEncoder("cross-encoder/nli-deberta-v3-base")
scores = nli.predict([(source_passage, atomic_claim)])
# Classifies each claim as Entailment, Neutral, or Contradiction</pre>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">3. Key Capabilities</h4>
        <ul style="color:var(--text-secondary); font-size:0.875rem; line-height:1.6; list-style-type:disc; padding-left:1.25rem;">
          <li><strong>Sentence-Level Attribution:</strong> Highlights unsupported or contradicted sentences directly in the Streamlit inspection UI.</li>
          <li><strong>Ground-Truth Guardrails:</strong> Separates verifiable facts from unsubstantiated extrapolations before answers reach end users.</li>
        </ul>
      `
    },
    wanderlust: {
      title: 'WanderLust — Full-Stack Property Rental Platform',
      content: `
        <div class="case-study-metric-banner">
          🚀 <strong>Impact Summary:</strong> Structured MVC Node.js/Express &amp; MongoDB platform · RESTful CRUD APIs · Schema validation tests · Automated GitHub Actions CI zero-downtime releases.
        </div>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">1. The Core Engineering Challenge</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Building a maintainable multi-resource rental marketplace requires clean separation between routing, validation, persistence, and automated checks so schema regressions never reach production.
        </p>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">2. MVC Architecture &amp; Validation Pipeline</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          Organized around Express controllers, Mongoose models with cascading review cleanup, and middleware-enforced schema validation on every listing and review mutation:
        </p>
        <pre style="background:#0a0a0a; border:1px solid var(--border-subtle); padding:1rem; border-radius:6px; font-family:var(--font-mono); font-size:0.8rem; color:#a78bfa; overflow-x:auto;">
// Express route with Joi/schema validation + async error wrapper
router.post("/listings", isLoggedIn, validateListing, wrapAsync(listingsController.create));</pre>

        <h4 style="color:#fff; font-size:1.05rem; margin:1.5rem 0 0.5rem;">3. CI/CD &amp; Deployment</h4>
        <ul style="color:var(--text-secondary); font-size:0.875rem; line-height:1.6; list-style-type:disc; padding-left:1.25rem;">
          <li><strong>Automated GitHub CI:</strong> Runs validation and route checks on every push prior to deployment.</li>
          <li><strong>Zero-Downtime Releases:</strong> Continuous deployment pipeline targeting cloud hosting with environment-isolated MongoDB Atlas storage.</li>
        </ul>
      `
    }
  };

      function openStudy(key) {
        const data = studies[key];
        if (!data) return;
        titleEl.textContent = data.title;
        bodyEl.innerHTML = data.content;
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (window.__lenis) window.__lenis.stop();
        if (window.playPortfolioSFX) window.playPortfolioSFX('modal');
      }

      function closeStudy() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
        if (window.__lenis) window.__lenis.start();
      }

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const proj = btn.getAttribute('data-project');
      openStudy(proj);
    });
  });

      document.querySelectorAll('.editorial-project-card[data-project]').forEach(card => {
        const mediaBox = card.querySelector('.project-img-wrapper');
        if (mediaBox) {
          mediaBox.addEventListener('click', (e) => {
            e.stopPropagation();
            const proj = card.getAttribute('data-project');
            if (card.getAttribute('data-has-video') === 'true' && window.__openProjectReel) {
              window.__openProjectReel(proj);
            } else if (proj) {
              openStudy(proj);
            }
          });
        }
      });

  if (closeBtn) closeBtn.addEventListener('click', closeStudy);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeStudy();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeStudy();
  });
}

/* --------------------------------------------------------------------------
   16. Background Ambient Music Player (Synthwave & Ambient Drone Fallback)
   -------------------------------------------------------------------------- */
function initBackgroundMusic() {
  const toggleBtn = document.getElementById('bgm-toggle-btn');
  const audioEl = document.getElementById('bgm-player');
  let isPlaying = false;
  let synthEngine = null;

  if (!toggleBtn) return;

  // Gentle, non-intrusive ambient background volume
  if (audioEl) {
    audioEl.volume = 0.35;
  }

  // Generative ambient drone fallback (Web Audio API)
  function createAmbientDrone() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      const ctx = new AudioContextClass();
      if (ctx.state === 'suspended') ctx.resume();

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.01, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 2.5);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450, ctx.currentTime);

      // Warm ambient chord progression (Dm9)
      const freqs = [146.83, 174.61, 220.00, 261.63, 329.63];
      const oscs = freqs.map((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        osc.connect(filter);
        osc.start();
        return osc;
      });

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      return {
        stop: () => {
          try {
            masterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
            setTimeout(() => {
              oscs.forEach(o => { try { o.stop(); } catch (e) { } });
              try { ctx.close(); } catch (e) { }
            }, 900);
          } catch (e) { }
        }
      };
    } catch (e) {
      console.warn('Web Audio ambient fallback error:', e);
      return null;
    }
  }

  async function playMusic() {
    isPlaying = true;
    toggleBtn.classList.add('playing');
    toggleBtn.setAttribute('title', 'Pause Background Music');
    toggleBtn.setAttribute('aria-label', 'Pause Background Music');

    if (audioEl) {
      try {
        await audioEl.play();
        return;
      } catch (err) {
        console.warn('MP3 play interrupted or blocked, using ambient synth fallback:', err);
      }
    }

    if (!synthEngine) {
      synthEngine = createAmbientDrone();
    }
  }

  function pauseMusic() {
    isPlaying = false;
    toggleBtn.classList.remove('playing');
    toggleBtn.setAttribute('title', 'Play Background Music');
    toggleBtn.setAttribute('aria-label', 'Play Background Music');

    if (audioEl) {
      try { audioEl.pause(); } catch (e) { }
    }

    if (synthEngine) {
      synthEngine.stop();
      synthEngine = null;
    }
  }

  toggleBtn.addEventListener('click', () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  });
}

/* --------------------------------------------------------------------------
   17. Hero Animated Typewriter (Dynamic Roles)
   -------------------------------------------------------------------------- */
function initHeroTypewriter() {
  const el = document.getElementById('hero-typewriter');
  if (!el) return;

  const roles = [
    'Next.js 15 & TypeScript Apps',
    'Real-Time Redis & Socket.io Systems',
    'YOLOv8 Edge Computer Vision',
    'Distributed Backend Platforms'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typeSpeed = 75;

  function typeTick() {
    const current = roles[roleIdx];

    if (isDeleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      typeSpeed = 35;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      typeSpeed = 75;
    }

    if (!isDeleting && charIdx === current.length) {
      typeSpeed = 1900;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typeSpeed = 400;
    }

    setTimeout(typeTick, typeSpeed);
  }

  typeTick();
}

/* --------------------------------------------------------------------------
   18. Custom Lag Ring Cursor (Desktop Fine Pointer)
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const labelEl = cursor.querySelector('.cursor-label');
  let targetX = -100;
  let targetY = -100;
  let curX = -100;
  let curY = -100;

  window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!cursor.classList.contains('visible')) {
          cursor.classList.add('visible');
        }
      }, { passive: true });

      document.addEventListener('mouseleave', () => {
        cursor.classList.remove('visible');
      });

      document.querySelectorAll('[data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', () => {
          const text = el.getAttribute('data-cursor') || 'View';
          if (labelEl) labelEl.textContent = text;
          cursor.classList.add('has-label');
        });
        el.addEventListener('mouseleave', () => {
          cursor.classList.remove('has-label');
        });
      });

      function tickCursor() {
        curX += (targetX - curX) * 0.18;
        curY += (targetY - curY) * 0.18;
        cursor.style.left = `${curX}px`;
        cursor.style.top = `${curY}px`;
        requestAnimationFrame(tickCursor);
      }
      requestAnimationFrame(tickCursor);
    }

    /* --------------------------------------------------------------------------
       19. Magnetic Accent Button
       -------------------------------------------------------------------------- */
    function initMagneticButton() {
      const btn = document.getElementById('magnetic-cta');
      if (!btn) return;

      btn.addEventListener('click', (e) => {
        const form = document.getElementById('contact-form');
        const nameInput = document.getElementById('form-name');
        if (!form) return;
        e.preventDefault();
        if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
          window.__lenis.scrollTo(form, { offset: -100 });
        } else {
          form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        setTimeout(() => {
          if (nameInput) nameInput.focus({ preventScroll: true });
        }, 450);
      });

      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
      });
    }

    /* --------------------------------------------------------------------------
       20. Live IST Clock in Footer
       -------------------------------------------------------------------------- */
    function initISTClock() {
      const el = document.getElementById('ist-clock');
      if (!el) return;

      function updateClock() {
        try {
          const now = new Date();
          const formatted = now.toLocaleTimeString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          });
          el.textContent = `${formatted} IST`;
        } catch (e) {
          el.textContent = 'IST (UTC+5:30)';
        }
      }

      updateClock();
      setInterval(updateClock, 1000);
    }

    /* --------------------------------------------------------------------------
       21. Lenis Smooth Scroll, GSAP Horizontal Gallery, Split-Text & Word Reveal
       -------------------------------------------------------------------------- */
    function initLenisAndMotion() {
      // 1. Scroll-linked Intro Word Highlighting
      const introEl = document.getElementById('intro-scroll-text');
      let introWords = [];
      if (introEl) {
        const rawWords = introEl.textContent.trim().split(/\s+/);
        introEl.innerHTML = rawWords.map(w => `<span class="reveal-word">${w}</span>`).join(' ');
        introWords = Array.from(introEl.querySelectorAll('.reveal-word'));
      }

      function updateIntroWords() {
        if (!introEl || !introWords.length) return;
        const rect = introEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh * 0.82 - rect.top) / (rect.height + vh * 0.38)));
        const litCount = Math.floor(progress * introWords.length);
        introWords.forEach((word, idx) => {
          if (idx <= litCount) word.classList.add('lit');
          else word.classList.remove('lit');
        });
      }

      window.addEventListener('scroll', updateIntroWords, { passive: true });
      updateIntroWords();

      // 2. Staggered Split-Text Reveal on Headlines
      const splitHeadlines = document.querySelectorAll('.split-text-reveal');
      splitHeadlines.forEach(el => {
        const nodes = Array.from(el.childNodes);
        const frag = document.createDocumentFragment();
        let wordIdx = 0;

        nodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) {
            const parts = node.textContent.split(/(\s+)/);
            parts.forEach(part => {
              if (!part) return;
              if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(part));
              } else {
                const wrap = document.createElement('span');
                wrap.className = 'split-word';
                const inner = document.createElement('span');
                inner.className = 'split-word-inner';
                inner.style.transitionDelay = `${wordIdx * 45}ms`;
                inner.textContent = part;
                wrap.appendChild(inner);
                frag.appendChild(wrap);
                wordIdx++;
              }
            });
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            const wrap = document.createElement('span');
            wrap.className = 'split-word';
            const inner = node.cloneNode(true);
            inner.classList.add('split-word-inner');
            inner.style.transitionDelay = `${wordIdx * 45}ms`;
            wrap.appendChild(inner);
            frag.appendChild(wrap);
            wordIdx++;
          }
        });

        el.innerHTML = '';
        el.appendChild(frag);
        el.classList.add('split-text-pending');
      });

      if ('IntersectionObserver' in window) {
        const splitObs = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.remove('split-text-pending');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15 });
        splitHeadlines.forEach(el => splitObs.observe(el));

        // Scroll reveal for paper timeline items
        const timelineItems = document.querySelectorAll('.scroll-reveal-item');
        const tlObs = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        timelineItems.forEach(item => tlObs.observe(item));
      } else {
        splitHeadlines.forEach(el => el.classList.remove('split-text-pending'));
        document.querySelectorAll('.scroll-reveal-item').forEach(el => el.classList.add('revealed'));
      }

      // 3. Lenis Smooth Scroll
      if (typeof window.Lenis === 'function') {
        const lenis = new window.Lenis({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true
        });
        window.__lenis = lenis;

        if (window.gsap && window.ScrollTrigger) {
          lenis.on('scroll', window.ScrollTrigger.update);
          window.gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
          });
          window.gsap.ticker.lagSmoothing(0);
        } else {
          function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
          }
          requestAnimationFrame(raf);
        }
      }

      // 4. 3-second hover video preview on the 3 video project cards (handled in initReelsViewer)
    }

/* --------------------------------------------------------------------------
   22. 9:16 Project Reels Viewer (Vertical Snap Feed + Lazy-Load + Auto-Play)
   -------------------------------------------------------------------------- */
function initReelsViewer() {
  const modal = document.getElementById('reels-modal');
  const feed = document.getElementById('reels-feed');
  const openHeroBtn = document.getElementById('open-reels-btn');
  const closeBtn = document.getElementById('close-reels-modal');
  const counterEl = document.getElementById('reels-counter');
  const prevBtn = document.getElementById('reels-prev-btn');
  const nextBtn = document.getElementById('reels-next-btn');
  const deepDiveTopBtn = document.getElementById('reels-deep-dive-top');

  if (!modal || !feed) return;

  const slides = Array.from(feed.querySelectorAll('.reel-slide'));
  let activeIndex = 0;

  function updateCounter(idx) {
    activeIndex = idx;
    if (counterEl) {
      counterEl.textContent = `${idx + 1} / ${slides.length}`;
    }
  }

  function pauseAllVideos() {
    slides.forEach((slide) => {
      const video = slide.querySelector('video');
      if (video) video.pause();
    });
  }

  function openReels(projectKey) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();

    let targetIdx = 0;
    if (projectKey) {
      const found = slides.findIndex((s) => s.getAttribute('data-project') === projectKey);
      if (found >= 0) targetIdx = found;
    }

    updateCounter(targetIdx);
    const targetSlide = slides[targetIdx];
    if (targetSlide) {
      targetSlide.scrollIntoView({ behavior: 'instant' });
      activateSlide(targetSlide);
    }
  }

  window.__openProjectReel = openReels;

  // 3-second hover preview loop on project cards
  document.querySelectorAll('.editorial-project-card').forEach((card) => {
    const previewVideo = card.querySelector('.card-preview-video');
    if (!previewVideo) return;

    previewVideo.addEventListener('timeupdate', () => {
      if (previewVideo.currentTime >= 3) {
        previewVideo.currentTime = 0;
      }
    });

    card.addEventListener('mouseenter', () => {
      if (!previewVideo.src && previewVideo.dataset.src) {
        previewVideo.src = previewVideo.dataset.src;
      }
      previewVideo.currentTime = 0;
      previewVideo.play().then(() => {
        card.classList.add('is-previewing');
      }).catch(() => {});
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-previewing');
      previewVideo.pause();
      previewVideo.currentTime = 0;
    });
  });

  function closeReels() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    pauseAllVideos();
    if (window.__lenis) window.__lenis.start();
  }

  function activateSlide(slide) {
    const video = slide.querySelector('video');
    if (!video) return;

    if (!video.src && video.dataset.src) {
      video.src = video.dataset.src;
    }
    video.muted = true;
    slide.classList.remove('paused');
    video.play().catch(() => {});
  }

  // Handle missing local .mp4 gracefully by showing poster + helper badge
  slides.forEach((slide) => {
    const video = slide.querySelector('video');
    if (!video) return;

    video.addEventListener('error', () => {
      slide.classList.add('no-video');
    });

    video.addEventListener('loadeddata', () => {
      slide.classList.remove('no-video');
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target.querySelector('video');
        if (!video) return;

        if (entry.isIntersecting && modal.classList.contains('open')) {
          const idx = slides.indexOf(entry.target);
          if (idx >= 0) updateCounter(idx);
          activateSlide(entry.target);
        } else {
          video.pause();
        }
      });
    }, { root: feed, threshold: 0.65 });

    slides.forEach((slide) => observer.observe(slide));
  }

  // Tap video to pause/play
  feed.addEventListener('click', (e) => {
    const video = e.target.closest('.reel-video');
    if (!video) return;
    const slide = video.closest('.reel-slide');
    if (slide?.classList.contains('no-video')) return;

    if (video.paused) {
      video.play().catch(() => {});
      slide?.classList.remove('paused');
    } else {
      video.pause();
      slide?.classList.add('paused');
    }
  });

  // Open triggers
  if (openHeroBtn) {
    openHeroBtn.addEventListener('click', () => openReels());
  }

  document.querySelectorAll('.btn-reel-trigger').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openReels(btn.getAttribute('data-reel'));
    });
  });

  // Jump from Reel straight to Architecture Case Study Modal
  if (deepDiveTopBtn) {
    deepDiveTopBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const activeSlide = slides[activeIndex];
      const proj = activeSlide?.getAttribute('data-project');
      closeReels();
      const triggerBtn = document.querySelector(`.btn-case-study[data-project="${proj}"]`);
      if (triggerBtn) triggerBtn.click();
    });
  }

  feed.querySelectorAll('.reel-deep-dive-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const proj = btn.getAttribute('data-project');
      closeReels();
      const triggerBtn = document.querySelector(`.btn-case-study[data-project="${proj}"]`);
      if (triggerBtn) triggerBtn.click();
    });
  });

  // Prev / Next arrows
  function scrollToIndex(idx) {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    slides[clamped]?.scrollIntoView({ behavior: 'smooth' });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => scrollToIndex(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollToIndex(activeIndex + 1));

  if (closeBtn) closeBtn.addEventListener('click', closeReels);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeReels();
  });

  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeReels();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      scrollToIndex(activeIndex + 1);
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      scrollToIndex(activeIndex - 1);
    }
  });
}





