/* ============================================================
   SF CYBER — Interações (JavaScript Vanilla ES6+)
   Os CTAs de WhatsApp são links diretos no HTML (target="_blank").
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Ícones Lucide ---------- */
  const renderIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };
  renderIcons();

  /* ---------- Animação de "decriptação" na headline ---------- */
  const heroTitle = document.getElementById('hero-title');

  if (heroTitle && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const lines = [...heroTitle.querySelectorAll('.neon-gradient')];
    const finalTexts = lines.map((line) => line.textContent);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*@!<>/';

    heroTitle.setAttribute('aria-label', finalTexts.join(' '));
    lines.forEach((line) => line.setAttribute('aria-hidden', 'true'));

    const decrypt = (line, finalText, delay) => {
      const start = Date.now() + delay;
      const duration = 1100;

      // Começa totalmente "criptografado"
      line.textContent = finalText.replace(/[^\s]/g, () => chars[Math.floor(Math.random() * chars.length)]);

      const tick = setInterval(() => {
        const now = Date.now();
        if (now < start) return;

        const progress = Math.min((now - start) / duration, 1);
        const locked = Math.floor(finalText.length * progress);
        let output = '';

        for (let i = 0; i < finalText.length; i++) {
          const char = finalText[i];
          if (char === ' ' || i < locked) {
            output += char;
          } else {
            output += chars[Math.floor(Math.random() * chars.length)];
          }
        }

        line.textContent = output;
        if (progress >= 1) {
          clearInterval(tick);
          line.textContent = finalText;
        }
      }, 40);

      return tick;
    };

    let decryptTimers = [];
    const playDecrypt = () => {
      decryptTimers.forEach(clearInterval);
      decryptTimers = lines.map((line, index) => decrypt(line, finalTexts[index], index * 220));
    };

    playDecrypt();
    setInterval(playDecrypt, 5000);
  }

  /* ---------- Menu mobile ---------- */
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  const menuIconWrap = document.getElementById('menu-icon-wrap');

  const setMenuIcon = (name) => {
    if (!menuIconWrap) return;
    menuIconWrap.innerHTML = `<i data-lucide="${name}"></i>`;
    renderIcons();
  };

  const closeMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    nav.classList.remove('is-open');
    setMenuIcon('menu');
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const willOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(willOpen));
      menuToggle.setAttribute('aria-label', willOpen ? 'Fechar menu' : 'Abrir menu');
      nav.classList.toggle('is-open', willOpen);
      setMenuIcon(willOpen ? 'x' : 'menu');
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) closeMenu();
    });
  }

  /* ---------- Scroll suave para âncoras internas ---------- */
  const header = document.querySelector('.site-header');

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetID = link.getAttribute('href').slice(1);
      if (!targetID) return;
      const target = document.getElementById(targetID);
      if (!target) return;

      event.preventDefault();
      const offset = header ? header.offsetHeight + 12 : 12;
      const top = targetID === 'topo'
        ? 0
        : target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      history.replaceState(null, '', '#' + targetID);
    });
  });

  /* ---------- Sombra do header ao rolar ---------- */
  const updateHeader = () => {
    if (header) header.classList.toggle('is-scrolled', window.pageYOffset > 12);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------- Animação de entrada ao rolar ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    let observerFired = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observerFired = true;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach((el) => observer.observe(el));

    // Fallback: garante que o conteúdo apareça se o observer for throttleado
    setTimeout(() => {
      if (!observerFired) revealElements.forEach((el) => el.classList.add('is-visible'));
    }, 1500);
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Link ativo na navegação ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { threshold: 0.25 });

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- Ano no rodapé ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
