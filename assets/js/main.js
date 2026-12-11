(() => {
  const root = document.documentElement;
  root.classList.add('is-ready');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Directional reveal observer. Elements re-enter when they leave the viewport,
  // so scrolling down reveals them and scrolling back reverses the transition.
  const revealNodes = [...document.querySelectorAll('[data-reveal]')];
  if (reduced || !('IntersectionObserver' in window)) {
    revealNodes.forEach(node => node.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, {threshold: 0.08, rootMargin: '-9% 0px -10% 0px'});
    revealNodes.forEach(node => revealObserver.observe(node));
  }

  // Header and scroll progress.
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress span');
  let queued = false;
  const updateScroll = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const percent = Math.max(0, Math.min(1, window.scrollY / max));
    if (progress) progress.style.transform = `scaleX(${percent})`;
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
    queued = false;
  };
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(updateScroll); }
  }, {passive:true});
  updateScroll();

  // Mobile navigation.
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded','false');
      menuButton.setAttribute('aria-label','Open navigation');
    };
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }

  // Correct active nav across the primary pages and nested legal pages.
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-links a').forEach(link => {
    const destination = (link.getAttribute('href') || '').split('/').pop().toLowerCase();
    const active = destination === current || (current === '' && destination === 'index.html');
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // Accessible FAQ accordion.
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // Local demo assistant. It is deliberately not represented as a live AI service.
  const panel = document.querySelector('.chat-panel');
  const fab = document.querySelector('.chat-fab');
  const close = document.querySelector('.chat-close');
  const openButtons = document.querySelectorAll('.open-chat');
  const setChat = open => {
    if (!panel) return;
    panel.classList.toggle('open', open);
    panel.setAttribute('aria-hidden', String(!open));
    if (fab) fab.setAttribute('aria-expanded', String(open));
  };
  if (fab) fab.addEventListener('click', () => setChat(!panel.classList.contains('open')));
  if (close) close.addEventListener('click', () => setChat(false));
  openButtons.forEach(btn => btn.addEventListener('click', event => { event.preventDefault(); setChat(true); }));
  if (panel) panel.querySelectorAll('[data-chat-answer]').forEach(btn => btn.addEventListener('click', () => {
    const answer = panel.querySelector('.chat-answer');
    if (answer) answer.textContent = btn.dataset.chatAnswer;
  }));

  // Contact form stays as a clearly marked demo until a backend is connected.
  document.querySelectorAll('[data-demo-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (status) status.textContent = 'Design preview only — your message was not sent or stored. Connect an approved form endpoint before launch.';
    form.reset();
  }));
})();
