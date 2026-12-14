(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  $('#yr').textContent = new Date().getFullYear();

  // Nav background on scroll
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  // Mobile drawer
  const burger = $('#burger'), drawer = $('#drawer');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', open);
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(!drawer.classList.contains('open')));
  $$('[data-close]').forEach(a => a.addEventListener('click', () => setMenu(false)));

  // Scroll-triggered fade-ins with stagger
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  $$('.fade').forEach(el => {
    const sibs = $$('.fade', el.parentElement).filter(s => s.parentElement === el.parentElement);
    el.style.setProperty('--d', (sibs.indexOf(el) * 0.09) + 's');
    io.observe(el);
  });

  // Active nav link
  const links = $$('[data-link]');
  const secs = links.map(l => $(l.getAttribute('href')));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => s && spy.observe(s));
  // Hero = About highlighted like the reference
  links[0].classList.add('active');
  new IntersectionObserver(([e]) => { if (e.isIntersecting) links.forEach((l, i) => l.classList.toggle('active', i === 0)); })
    .observe($('#hero'));

  // Gentle parallax on hero art
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const layers = $$('[data-depth]');
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY;
        if (y < innerHeight * 1.2) layers.forEach(l => l.style.translate = `0 ${y * -parseFloat(l.dataset.depth)}px`);
        ticking = false;
      });
    }, { passive: true });
    addEventListener('pointermove', (e) => {
      if (scrollY > innerHeight) return;
      const x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
      layers.forEach(l => { const d = parseFloat(l.dataset.depth) * 160; l.style.transform = `translate3d(${-x * d}px,${-y * d}px,0)`; });
    }, { passive: true });
  }
})();
