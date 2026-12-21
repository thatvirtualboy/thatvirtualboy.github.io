(() => {
  // Keep the full library and all lesson text available without JavaScript.
  const select = (group, change) => {
    const buttons = [...group.querySelectorAll('button')];
    for (const button of buttons) {
      button.addEventListener('click', () => {
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        change(button);
      });
    }
    group.hidden = false;
  };

  const menu = document.querySelector('.mobile-nav');
  document.addEventListener('click', event => {
    if (!event.target.closest('.mobile-nav summary')) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });

  const filters = document.querySelector('[data-filters]');
  if (filters) {
    const projects = [...document.querySelectorAll('.project')];
    select(filters, ({dataset: {category}}) => {
      projects.forEach(card => card.hidden = category !== 'all' && card.dataset.kind !== category);
      document.querySelector('#matches').textContent = projects.filter(card => !card.hidden).length + ' tutorials';
    });
  }

  const platforms = document.querySelector('[data-platforms]');
  if (platforms) {
    const slides = [...document.querySelectorAll('[data-slide]')];
    const screens = [...document.querySelectorAll('[data-screen]')];
    const alt = screens.map(screen => screen.querySelector('img').alt.replace(/ on iPad$/, ''));
    let platform = 'iPad';
    function show(index) {
      slides.forEach((item, i) => item.open = i === index);
      screens.forEach((item, i) => item.hidden = i !== index);
      const current = screens[index];
      const image = current.querySelector('img');
      const vision = platform === 'VisionPro';
      current.href = vision ? current.dataset.vision : current.dataset.ipad;
      image.src = current.href;
      image.alt = alt[index] + (vision ? ' on Apple Vision Pro' : ' on iPad');
    }
    slides.forEach((slide, i) => slide.querySelector('summary').addEventListener('click', event => {
      event.preventDefault();
      show(i);
      if (window.matchMedia('(max-width: 780px)').matches) {
        document.querySelector('.screen').scrollIntoView({block: 'start'});
      }
    }));
    select(platforms, button => {
      platform = button.dataset.platform;
      show(Math.max(0, slides.findIndex(slide => slide.open)));
    });
  }

  const lesson = document.querySelector('.lesson');
  if (lesson) {
    const art = lesson.querySelector('.lesson-art');
    const picture = art.querySelector('img');
    const link = art.querySelector('a');
    const status = art.querySelector('[role=status]');
    const steps = [...lesson.querySelectorAll('[data-step]')];
    const previous = art.querySelector('[data-prev]');
    const next = art.querySelector('[data-next]');
    const compact = window.matchMedia('(max-width: 780px)');
    let active;
    function display(index) {
      // The overview and the last step share the finished artwork.
      active = (index + steps.length + 1) % (steps.length + 1);
      steps.forEach((step, i) => step.open = i + 1 === active);
      const indexToShow = active && !compact.matches ? active - 1 : steps.length - 1;
      const frame = steps[indexToShow].querySelector('.inline-step img');
      picture.src = link.href = frame.src;
      picture.alt = frame.alt;
      status.textContent = active ? 'Step ' + active + ' of ' + steps.length : 'Finished design';
      previous.setAttribute('aria-label', active === 1 ? 'See finished design' : 'Previous step');
      next.setAttribute('aria-label', active === steps.length ? 'See finished design' : 'Next step');
    }
    steps.forEach((step, i) => step.querySelector('summary').addEventListener('click', event => {
      event.preventDefault();
      display(active === i + 1 ? 0 : i + 1);
      if (compact.matches && active) step.scrollIntoView({ block: 'start' });
    }));
    previous.addEventListener('click', () => display(active - 1));
    next.addEventListener('click', () => display(active + 1));
    compact.addEventListener('change', () => display(active));
    display(0);
    art.hidden = false;
  }

  const privacy = document.getElementById('privacy');
  function openPrivacy() {
    if (privacy && location.hash === '#privacy') privacy.open = true;
  }
  openPrivacy();
  window.addEventListener('hashchange', openPrivacy);
})();
