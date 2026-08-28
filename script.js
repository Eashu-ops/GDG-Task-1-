(function () {
  'use strict';

  const DEADLINE = new Date('2026-09-30T23:59:59');
  const INTRO_DURATION = 5000;
  const TYPEWRITER_PHRASES = [
    'GDG VITM Core Recruitment',
    'Build With Google',
    'Innovate. Collaborate. Ship.',
    'Join The Core Team 2026-27',
  ];

  // Function: initIntro - Handles intro screen initialization, auto-dismiss, and logo animations
  function initIntro() {
    const intro = document.getElementById('rocket-intro');
    const skipBtn = document.getElementById('prism-skip-btn');
    const mainContent = document.getElementById('main-content');
    const progressRing = document.querySelector('.skip-progress-ring');

    if (!intro) return;

    initPrismCanvas();
    spawnMiniLogos();

    requestAnimationFrame(() => {
      if (progressRing) progressRing.classList.add('animate');
    });

    const autoTimer = setTimeout(() => dismissIntro(), INTRO_DURATION);

    skipBtn.addEventListener('click', () => {
      clearTimeout(autoTimer);
      dismissIntro();
    });

    function dismissIntro() {
      intro.classList.add('fade-out');
      setTimeout(() => {
        intro.style.display = 'none';
        mainContent.classList.add('visible');
      }, 800);
    }
  }

  // Function: spawnMiniLogos - Spawns floating mini GDG logos for intro transition
  function spawnMiniLogos() {
    const container = document.getElementById('intro-mini-logos');
    const mainLogo = document.getElementById('intro-main-logo');
    if (!container) return;
    container.innerHTML = '';

    setTimeout(() => {
      if (mainLogo) mainLogo.classList.add('shatter');
    }, 1100);

    setTimeout(() => {
      const count = 20;
      const svgMarkup = `
        <svg viewBox="0 0 88 56" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke-width="10" stroke-linecap="round">
            <line x1="33" y1="13" x2="13" y2="28" stroke="#EA4335"/>
            <line x1="13" y1="28" x2="33" y2="43" stroke="#4285F4"/>
            <line x1="53" y1="13" x2="73" y2="28" stroke="#34A853"/>
            <line x1="73" y1="28" x2="53" y2="43" stroke="#FBBC04"/>
          </g>
        </svg>`;

      for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'intro-mini-logo';
        el.innerHTML = svgMarkup;

        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const dist = Math.random() * 38 + 18;
        const x = 50 + Math.cos(angle) * dist;
        const y = 50 + Math.sin(angle) * dist;
        const size = Math.random() * 24 + 18;

        const rotStart = (Math.random() - 0.5) * 180;
        const rotEnd = (Math.random() - 0.5) * 60;

        const dx1 = (Math.random() - 0.5) * 30, dy1 = (Math.random() - 0.5) * 30;
        const dx2 = (Math.random() - 0.5) * 30, dy2 = (Math.random() - 0.5) * 30;
        const dx3 = (Math.random() - 0.5) * 30, dy3 = (Math.random() - 0.5) * 30;
        const dx4 = (Math.random() - 0.5) * 30, dy4 = (Math.random() - 0.5) * 30;

        Object.assign(el.style, {
          left: x + '%',
          top: y + '%',
          width: size + 'px',
          height: (size * 0.63) + 'px',
          '--rot-start': rotStart + 'deg',
          '--rot-end': rotEnd + 'deg',
          '--dx1': dx1 + 'px', '--dy1': dy1 + 'px',
          '--dx2': dx2 + 'px', '--dy2': dy2 + 'px',
          '--dx3': dx3 + 'px', '--dy3': dy3 + 'px',
          '--dx4': dx4 + 'px', '--dy4': dy4 + 'px',
          animationDelay: (Math.random() * 0.15) + 's, ' + (Math.random() * 0.4) + 's'
        });

        container.appendChild(el);
      }
    }, 1150);
  }

  // Function: initPrismCanvas - Initializes interactive particle background canvas
  function initPrismCanvas() {
    const canvas = document.getElementById('prism-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [], animId;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#4285F4', '#EA4335', '#FBBC04', '#34A853', '#ffffff'];

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 1.2;
        this.speedY = (Math.random() - 0.5) * 1.2;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.6 + 0.2;
        this.life = Math.random() * 200 + 100;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
        if (this.life <= 0 || this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity * (this.life / 200);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle());

    function drawLines() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = particles[i].color;
            ctx.globalAlpha = (1 - dist / 120) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }
    }

    let pulsePhase = 0;
    function drawPrism() {
      pulsePhase += 0.02;
      const pulse = (Math.sin(pulsePhase) + 1) / 2;
      const title = document.querySelector('.prism-title');
      if (title) title.style.setProperty('--pulse', pulse * 0.3);

      const cx = w / 2, cy = h / 2;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300);
      grad.addColorStop(0, `rgba(138, 43, 226, ${0.08 + pulse * 0.05})`);
      grad.addColorStop(0.5, `rgba(66, 133, 244, ${0.04 + pulse * 0.03})`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 300, cy - 300, 600, 600);
    }

    function animate() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, w, h);
      drawPrism();
      particles.forEach(p => { p.update(); p.draw(); });
      drawLines();
      animId = requestAnimationFrame(animate);
    }
    animate();

    const observer = new MutationObserver(() => {
      const intro = document.getElementById('rocket-intro');
      if (intro && intro.style.display === 'none') {
        cancelAnimationFrame(animId);
        observer.disconnect();
      }
    });
    observer.observe(document.getElementById('rocket-intro'), { attributes: true, attributeFilter: ['style', 'class'] });
  }

  // Function: initCountdown - Manages recruitment deadline countdown timer
  function initCountdown() {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');
    if (!daysEl) return;

    function update() {
      const now = new Date();
      const diff = DEADLINE - now;

      if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        document.querySelector('.countdown-container').classList.add('countdown-closed');
        document.querySelector('.countdown-label').textContent = '🚫 Applications are now closed';
        document.querySelectorAll('.nav-cta, .hero-btn-primary, .nav-links-apply-btn, .card-arrow').forEach(btn => {
          btn.textContent = 'Closed';
          btn.style.pointerEvents = 'none';
          btn.style.opacity = '0.5';
        });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      animateFlip(daysEl, String(days).padStart(2, '0'));
      animateFlip(hoursEl, String(hours).padStart(2, '0'));
      animateFlip(minsEl, String(mins).padStart(2, '0'));
      animateFlip(secsEl, String(secs).padStart(2, '0'));
    }

    function animateFlip(el, newVal) {
      if (el.textContent !== newVal) {
        el.textContent = newVal;
        el.classList.remove('flip-animate');
        void el.offsetWidth;
        el.classList.add('flip-animate');
      }
    }

    update();
    setInterval(update, 1000);
  }

  // Function: initTypewriter - Handles animated typewriter text effect
  function initTypewriter() {
    const el = document.getElementById('hero-typewriter-text');
    if (!el) return;

    let phraseIdx = 0, charIdx = 0, isDeleting = false;
    const typeSpeed = 80, deleteSpeed = 40, pauseTime = 2000;

    function tick() {
      const phrase = TYPEWRITER_PHRASES[phraseIdx];

      if (isDeleting) {
        charIdx--;
        el.textContent = phrase.substring(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % TYPEWRITER_PHRASES.length;
          setTimeout(tick, 400);
          return;
        }
        setTimeout(tick, deleteSpeed);
      } else {
        charIdx++;
        el.textContent = phrase.substring(0, charIdx);
        if (charIdx === phrase.length) {
          isDeleting = true;
          setTimeout(tick, pauseTime);
          return;
        }
        setTimeout(tick, typeSpeed);
      }
    }

    setTimeout(tick, 500);
  }

  // Function: initScrollSpy - Handles scroll-based navigation active states & navbar styling
  function initScrollSpy() {
    const sections = ['hero', 'countdown', 'domains', 'why-join', 'footer'];
    const navLinks = document.querySelectorAll('.nav-links a[data-section]');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.remove('active');
            const section = link.dataset.section;
            if (section === id || (section === 'domains' && id === 'countdown')) {
              link.classList.add('active');
            }
          });
        }
      });
    }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  // Function: initMobileMenu - Handles mobile drawer menu open/close events
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const backdrop = document.getElementById('nav-backdrop');
    const closeBtn = document.getElementById('mobile-nav-close');
    const mobileApply = document.getElementById('mobile-nav-apply-btn');

    function openMenu() { navLinks.classList.add('open'); backdrop.classList.add('active'); hamburger.classList.add('active'); }
    function closeMenu() { navLinks.classList.remove('open'); backdrop.classList.remove('active'); hamburger.classList.remove('active'); }

    hamburger.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);

    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

    if (mobileApply) mobileApply.addEventListener('click', () => { closeMenu(); openModal(); });
  }

  let currentStep = 1;
  const totalSteps = 3;

  // Function: openModal - Opens application enrollment modal wizard
  function openModal(domain) {
    const modal = document.getElementById('enrollment-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    currentStep = 1;
    updateWizard();

    document.getElementById('enrollment-form').style.display = '';
    document.querySelector('.wizard-progress').style.display = '';
    document.getElementById('wizard-success').classList.remove('active');

    if (domain) {
      const domainSelect = document.getElementById('domain-select');
      domainSelect.value = domain;
    }

    loadDraft();
  }

  // Function: closeModal - Closes application enrollment modal
  function closeModal() {
    const modal = document.getElementById('enrollment-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Function: updateWizard - Updates active wizard step panels and step progress UI
  function updateWizard() {
    document.querySelectorAll('.wizard-panel').forEach(p => p.classList.remove('active'));
    const activePanel = document.querySelector(`.wizard-panel[data-panel="${currentStep}"]`);
    if (activePanel) activePanel.classList.add('active');

    document.querySelectorAll('.wizard-step-indicator').forEach(ind => {
      const step = parseInt(ind.dataset.step);
      ind.classList.remove('active', 'completed');
      if (step === currentStep) ind.classList.add('active');
      else if (step < currentStep) ind.classList.add('completed');
    });

    const lines = document.querySelectorAll('.wizard-step-line');
    lines.forEach((line, idx) => {
      line.classList.toggle('completed', idx < currentStep - 1);
    });

    const backBtn = document.getElementById('wizard-back');
    const nextBtn = document.getElementById('wizard-next');
    const submitBtn = document.getElementById('wizard-submit');

    backBtn.style.display = currentStep === 1 ? 'none' : '';
    nextBtn.style.display = currentStep === totalSteps ? 'none' : '';
    submitBtn.style.display = currentStep === totalSteps ? '' : 'none';
  }

  // Function: validateStep - Validates required fields and email formatting in wizard step
  function validateStep(step) {
    let valid = true;
    const panel = document.querySelector(`.wizard-panel[data-panel="${step}"]`);
    const requiredFields = panel.querySelectorAll('[required]');

    requiredFields.forEach(field => {
      const group = field.closest('.form-group');
      if (!field.value.trim()) {
        group.classList.add('error');
        valid = false;
      } else {
        group.classList.remove('error');
      }

      if (field.type === 'email' && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value.trim())) {
          group.classList.add('error');
          group.querySelector('.error-message').textContent = 'Please enter a valid email address';
          valid = false;
        }
      }
    });

    return valid;
  }

  // Function: saveDraft - Saves form field values into localStorage
  function saveDraft() {
    const form = document.getElementById('enrollment-form');
    const data = {};
    form.querySelectorAll('input, select, textarea').forEach(field => {
      if (field.name) data[field.name] = field.value;
    });
    localStorage.setItem('gdg-draft', JSON.stringify(data));
    showToast('Draft saved! 💾');
  }

  // Function: loadDraft - Populates form fields from saved localStorage draft
  function loadDraft() {
    const saved = localStorage.getItem('gdg-draft');
    if (!saved) return;
    try {
      const data = JSON.parse(saved);
      const form = document.getElementById('enrollment-form');
      Object.keys(data).forEach(key => {
        const field = form.querySelector(`[name="${key}"]`);
        if (field && !field.value) field.value = data[key];
      });
    } catch (e) { /* ignore */ }
  }

  // Function: initWizard - Attaches event listeners for wizard form step navigation and submit
  function initWizard() {
    const nextBtn = document.getElementById('wizard-next');
    const backBtn = document.getElementById('wizard-back');
    const saveDraftBtn = document.getElementById('wizard-save-draft');
    const form = document.getElementById('enrollment-form');
    const closeBtn = document.getElementById('modal-close');

    nextBtn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        currentStep = Math.min(currentStep + 1, totalSteps);
        updateWizard();
      }
    });

    backBtn.addEventListener('click', () => {
      currentStep = Math.max(currentStep - 1, 1);
      updateWizard();
    });

    saveDraftBtn.addEventListener('click', saveDraft);
    closeBtn.addEventListener('click', closeModal);

    document.getElementById('enrollment-modal').addEventListener('click', (e) => {
      if (e.target.id === 'enrollment-modal') closeModal();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateStep(currentStep)) return;

      form.style.display = 'none';
      document.querySelector('.wizard-progress').style.display = 'none';
      document.getElementById('wizard-success').classList.add('active');

      localStorage.removeItem('gdg-draft');
      launchConfetti();
    });

    form.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('input', () => {
        const group = field.closest('.form-group');
        if (group) group.classList.remove('error');
      });
    });
  }

  // Function: initDomainCards - Attaches click handlers to domain cards to open modal
  function initDomainCards() {
    document.querySelectorAll('.domain-card').forEach(card => {
      card.addEventListener('click', () => {
        const domain = card.dataset.domain;
        openModal(domain);
      });
    });
  }

  // Function: initApplyButtons - Attaches click handlers to CTA buttons to open modal
  function initApplyButtons() {
    const navApply = document.getElementById('nav-apply-btn');
    const heroApply = document.getElementById('hero-apply-btn');

    if (navApply) navApply.addEventListener('click', () => openModal());
    if (heroApply) heroApply.addEventListener('click', () => openModal());
  }

  // Function: launchConfetti - Triggers interactive confetti canvas animation on success
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.display = 'block';

    const colors = ['#4285F4', '#EA4335', '#FBBC04', '#34A853', '#ff6b9d', '#c56cf0', '#00d2d3'];
    const confetti = [];

    for (let i = 0; i < 150; i++) {
      confetti.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 10 + 5,
        h: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 3 + 2,
        speedX: (Math.random() - 0.5) * 4,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10,
        opacity: 1,
      });
    }

    let frame = 0;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      confetti.forEach(c => {
        c.y += c.speedY;
        c.x += c.speedX;
        c.rotation += c.rotSpeed;
        if (frame > 120) c.opacity -= 0.01;

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate((c.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, c.opacity);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      });

      if (frame < 200 && confetti.some(c => c.opacity > 0)) {
        requestAnimationFrame(animate);
      } else {
        canvas.style.display = 'none';
      }
    }
    animate();
  }

  // Function: showToast - Displays floating toast alert with specified message
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 3000);
  }

  // Function: initScrollReveal - Initializes IntersectionObserver for scroll animations
  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
  }

  // Function: initGlitters - Periodically spawns background glitter light effects
  function initGlitters() {
    const container = document.getElementById('hero-glitters');
    if (!container) return;
    const colors = ['#4285F4', '#EA4335', '#FBBC04', '#34A853'];

    function spawnGlitter() {
      const glitter = document.createElement('span');
      glitter.className = 'glitter';
      const size = Math.random() * 4 + 2;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const duration = Math.random() * 3 + 2;

      Object.assign(glitter.style, {
        width: size + 'px',
        height: size + 'px',
        background: color,
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
        boxShadow: `0 0 ${size * 2}px ${color}`,
        animation: `glitterFloat ${duration}s ease-in forwards`,
        opacity: '0',
      });

      container.appendChild(glitter);
      setTimeout(() => glitter.remove(), duration * 1000 + 200);
    }

    setInterval(spawnGlitter, 280);
    for (let i = 0; i < 12; i++) setTimeout(spawnGlitter, i * 60);
  }

  // Function: initTerminalCursor - Initializes custom interactive terminal caret cursor
  function initTerminalCursor() {
    const cursor = document.getElementById('terminal-cursor');
    const textEl = document.getElementById('terminal-cursor-text');
    if (!cursor || !textEl) return;

    if ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cursor.style.display = 'none';
      document.body.style.cursor = '';
      return;
    }

    let targetX = -100, targetY = -100;
    let currentX = -100, currentY = -100;

    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    });

    function animateCursor() {
      currentX += (targetX - currentX) * 0.25;
      currentY += (targetY - currentY) * 0.25;
      cursor.style.left = currentX.toFixed(2) + 'px';
      cursor.style.top = currentY.toFixed(2) + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.addEventListener('mouseover', (e) => {
      const card = e.target.closest('.domain-card');
      const defaultEl = e.target.closest('.nav-links a[data-section], .hero-btn-secondary, .prism-skip-btn');
      const btn = e.target.closest('button, .nav-cta, .hero-btn-primary');
      const link = e.target.closest('a, .social-link');
      const input = e.target.closest('input, select, textarea');

      if (card) {
        const color = card.dataset.color || 'blue';
        cursor.classList.add('hovered');
        cursor.dataset.color = color;
        textEl.textContent = '[ APPLY ]';
      } else if (defaultEl) {
        cursor.classList.remove('hovered');
        delete cursor.dataset.color;
        textEl.textContent = '</>';
      } else if (btn) {
        cursor.classList.add('hovered');
        cursor.dataset.color = 'blue';
        textEl.textContent = '[ APPLY ]';
      } else if (link) {
        cursor.classList.add('hovered');
        cursor.dataset.color = 'green';
        textEl.textContent = '[ VISIT ]';
      } else if (input) {
        cursor.classList.add('hovered');
        cursor.dataset.color = 'yellow';
        textEl.textContent = '[ TYPE | ]';
      } else {
        cursor.classList.remove('hovered');
        delete cursor.dataset.color;
        textEl.textContent = '</>';
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (!e.relatedTarget) {
        cursor.classList.remove('hovered');
        delete cursor.dataset.color;
        textEl.textContent = '</>';
      }
    });
  }

  // Entry Point Initialization
  document.addEventListener('DOMContentLoaded', () => {
    initIntro();
    initCountdown();
    initTypewriter();
    initScrollSpy();
    initMobileMenu();
    initWizard();
    initDomainCards();
    initApplyButtons();
    initScrollReveal();
    initGlitters();
    initTerminalCursor();
  });

})();
