(() => {
  'use strict';

  const site = document.body.dataset.holidaySite;
  if (!site) return;

  const brand = {
    gso: { selector: 'header .h-logo_img', file: 'gso-garland.png', nativeWidth: 291, referenceWidth: 294, x: -1, afterLogo: true },
    estrada: { selector: 'header .h-logo_img', file: 'estrada-sign.png', nativeWidth: 250, referenceWidth: 216.6, x: -18.7, y: -18, replace: true },
    tower: { selector: 'header .logo-img img', file: 'tower-ornaments.png', nativeWidth: 169, referenceWidth: 80, x: -28, y: -10, replace: true },
  }[site];

  // Light centers and ornament cutouts use the original PNG coordinates.
  const estradaBulbs = [
    { center: [77, 52], period: 5.6, delay: -0.7 },
    { center: [183, 43], period: 6.4, delay: -2.8 },
    { center: [265, 60], period: 5.9, delay: -4.5 },
    { center: [343, 64], period: 7.1, delay: -1.8 },
    { center: [441, 59], period: 6.1, delay: -3.4 },
    { center: [519, 64], period: 6.7, delay: -5.2 },
    { center: [587, 59], period: 5.7, delay: -1.2 },
    { center: [657, 64], period: 6.3, delay: -3.1 },
    { center: [714, 70], period: 5.5, delay: -4.5 },
  ];
  const towerBaubles = [
    {
      anchor: [124.5, 3], turn: 3.2, period: 8.6, delay: -3.1,
      outline: [[92, 0], [137, 0], [137, 110], [153, 116], [153, 187], [92, 187]],
    },
    {
      anchor: [176.5, 3], turn: 3.0, period: 7.2, delay: -5.3,
      outline: [[138, 0], [214, 0], [214, 97], [208, 108], [138, 108]],
    },
    {
      anchor: [236, 3], turn: 3.4, period: 7.9, delay: -1.7,
      outline: [[222, 0], [267, 0], [267, 146], [207, 146], [207, 104], [214, 96], [222, 86]],
    },
  ];

  function addBrandDetails(decoration, art) {
    if (site === 'gso') {
      const star = new Image();
      star.className = 'holiday-star';
      star.alt = '';
      star.src = '../assets/art/gso-champagne-star.png';
      decoration.prepend(star);
      return;
    }

    decoration.style.setProperty('--holiday-brand-art', `url("${art.src}")`);

    function addLayer(name, period, delay) {
      const layer = document.createElement('span');
      layer.className = `holiday-brand-layer ${name}`;
      layer.style.setProperty('--holiday-period', `${period}s`);
      layer.style.setProperty('--holiday-delay', `${delay}s`);
      decoration.append(layer);
      return layer;
    }

    if (site === 'estrada') {
      for (const { center: [x, y], period, delay } of estradaBulbs) {
        const bulb = addLayer('holiday-bulb', period, delay);
        bulb.style.setProperty('--holiday-bulb-center', `${x / 750 * 100}% ${y / 300 * 100}%`);
      }
    }

    if (site === 'tower') {
      const position = ([x, y]) => `${x / 507 * 100}% ${y / 297 * 100}%`;
      for (const { anchor, turn, period, delay, outline } of towerBaubles) {
        const bauble = addLayer('holiday-bauble', period, delay);
        bauble.style.clipPath = `polygon(${outline.map(position).join(', ')})`;
        bauble.style.transformOrigin = position(anchor);
        bauble.style.setProperty('--holiday-turn', `${turn}deg`);
      }
      decoration.classList.add('holiday-tower-decoration');
    }
  }

  function imageBox(image) {
    const box = image.getBoundingClientRect();
    const ratio = image.naturalWidth / image.naturalHeight;
    if (!ratio || !box.height) return box;
    const width = Math.min(box.width, box.height * ratio);
    const height = width / ratio;
    return { width, height, left: box.left + (box.width - width) / 2, top: box.top + (box.height - height) / 2 };
  }

  function mountBrand() {
    if (!brand) return;
    document.querySelectorAll(brand.selector).forEach(original => {
      const host = original.closest('a') || original.parentElement;
      if (!host) return;
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      host.style.overflow = 'visible';
      const decoration = document.createElement('span');
      decoration.className = 'holiday-decoration';
      decoration.setAttribute('aria-hidden', 'true');
      decoration.hidden = true;
      const art = new Image();
      art.className = 'holiday-decoration-art';
      art.alt = '';
      decoration.append(art);

      let nextLayout;
      function layout() {
        nextLayout = 0;
        const originalBox = imageBox(original);
        const hostBox = host.getBoundingClientRect();
        if (!originalBox.width || !hostBox.width || !art.naturalWidth) {
          decoration.hidden = true;
          original.classList.remove('holiday-original-hidden');
          return;
        }
        const parentScale = host.offsetWidth ? hostBox.width / host.offsetWidth : 1;
        const size = originalBox.width / brand.referenceWidth;
        const offsetY = brand.afterLogo ? originalBox.height + size : brand.y * size;
        decoration.style.left = `${(originalBox.left - hostBox.left + brand.x * size) / parentScale - host.clientLeft}px`;
        decoration.style.top = `${(originalBox.top - hostBox.top + offsetY) / parentScale - host.clientTop}px`;
        decoration.style.width = `${brand.nativeWidth * size / parentScale}px`;
        decoration.hidden = false;
        original.classList.toggle('holiday-original-hidden', Boolean(brand.replace));
      }

      function requestLayout() {
        if (!nextLayout) nextLayout = requestAnimationFrame(layout);
      }

      art.addEventListener('load', requestLayout);
      original.addEventListener('load', requestLayout);
      art.src = `../assets/art/${brand.file}`;
      addBrandDetails(decoration, art);
      host.append(decoration);
      new ResizeObserver(requestLayout).observe(original);
      window.addEventListener('resize', requestLayout, { passive: true });
      window.addEventListener('scroll', requestLayout, { passive: true });
      requestLayout();
    });
  }

  function restrictPreviewForms() {
    document.addEventListener('submit', event => {
      if (!event.target.matches('form[data-holiday-demo-form]')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      let status = event.target.querySelector('.holiday-form-status');
      if (!status) {
        status = document.createElement('p');
        status.className = 'holiday-form-status';
        status.setAttribute('role', 'status');
        const link = document.createElement('a');
        link.href = document.body.dataset.origin;
        link.textContent = 'Открыть форму на сайте';
        status.append(link);
        event.target.append(status);
      }
    }, true);
  }

  const planes = [
    { share: .45, low: 2.6, high: 5.4, fall: 17, sway: 7, opacity: .53, flake: false },
    { share: .38, low: 8, high: 15, fall: 31, sway: 11, opacity: .82, flake: true },
    { share: .17, low: 16, high: 25, fall: 49, sway: 16, opacity: .85, flake: true },
  ];
  const standardForks = [[7.5, -15, -20.2], [5.3, -7, -11.5]];
  const goldForks = [[6.3, -15.8, -21.5], [3.8, -8.6, -13.1]];
  const shades = {
    ice: { fill: '#a3c9df', edge: '#f6fbff' },
    gold: { fill: '#9d6921', forks: goldForks, lineWidth: 3.8 },
    champagne: { fill: '#f8d687', forks: goldForks, lineWidth: 3.8 },
    stage: { fill: '#fff4ff', edge: '#795e82' },
    tower: { fill: '#eefaff', edge: '#557e9b' },
  };

  function makeSprite({ fill, edge, forks = standardForks, lineWidth = 3.5 }, flake) {
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const ink = sprite.getContext('2d');
    ink.translate(32, 32);
    ink.lineCap = 'round';
    ink.lineJoin = 'round';
    if (!flake) {
      ink.fillStyle = fill;
      ink.beginPath();
      ink.arc(0, 0, 23, 0, Math.PI * 2);
      ink.fill();
      return sprite;
    }
    const pattern = new Path2D();
    for (let arm = 0; arm < 6; arm++) {
      const angle = arm * Math.PI / 3;
      const point = (x, y) => [x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle)];
      pattern.moveTo(0, 0);
      pattern.lineTo(...point(0, -25));
      for (const [spread, tip, joint] of forks) {
        pattern.moveTo(...point(-spread, tip));
        pattern.lineTo(...point(0, joint));
        pattern.lineTo(...point(spread, tip));
      }
    }
    if (edge) {
      ink.strokeStyle = edge;
      ink.globalAlpha = .67;
      ink.lineWidth = 6;
      ink.stroke(pattern);
    }
    ink.strokeStyle = fill;
    ink.globalAlpha = 1;
    ink.lineWidth = lineWidth;
    ink.stroke(pattern);
    return sprite;
  }

  function mountSnow() {
    const canvas = document.createElement('canvas');
    canvas.className = 'holiday-snow';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.append(canvas);
    const ink = canvas.getContext('2d');
    if (!ink) return;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const sprites = new Map(Object.entries(shades).map(([type, colors]) => [type, [makeSprite(colors, false), makeSprite(colors, true)]]));
    const defaultPalette = { gso: 'gold', estrada: 'stage', tower: 'tower' }[site] ?? 'ice';
    const hero = document.querySelector('.main-screen, .slider_area');
    const footer = document.querySelector('footer, .footer');
    const towerNotice = site === 'tower' ? document.querySelector('.slider_area + .container') : null;
    const logo = brand ? document.querySelector(brand.selector) : null;
    let width = 0;
    let height = 0;
    let particles = [];
    let frame = 0;
    let lastTime = 0;

    function particle(plane, initial) {
      return {
        plane, x: Math.random() * width, y: initial ? Math.random() * height : -25,
        size: plane.low + Math.random() * (plane.high - plane.low),
        speed: plane.fall * (.72 + Math.random() * .58),
        angle: Math.random() * Math.PI, spin: (Math.random() - .5) * .48,
        phase: Math.random() * 6.28, drift: (Math.random() - .5) * 2,
        opacity: plane.opacity * (.62 + Math.random() * .38),
      };
    }

    function resize() {
      width = document.documentElement.clientWidth;
      height = window.innerHeight;
      const density = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      ink.setTransform(density, 0, 0, density, 0, 0);
      const total = Math.max(26, Math.min(96, Math.round(width * height / 17400)));
      particles = planes.flatMap(plane => Array.from({ length: Math.round(total * plane.share) }, () => particle(plane, true)));
      draw(0, false);
    }

    function draw(seconds, moving) {
      ink.clearRect(0, 0, width, height);
      const logoBox = logo?.getBoundingClientRect();
      const heroBox = hero?.getBoundingClientRect();
      const footerTop = footer?.getBoundingClientRect().top ?? Infinity;
      const notice = towerNotice?.getBoundingClientRect();

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (moving) {
          p.y += p.speed * seconds;
          p.phase += seconds * (.8 + p.speed / 90);
          p.x += (p.drift * 3 + Math.sin(p.phase) * p.plane.sway) * seconds;
          p.angle += p.spin * seconds;
          if (p.y > height + 24) particles[i] = particle(p.plane, false);
          if (p.x < -22) p.x = width + 18;
          if (p.x > width + 22) p.x = -18;
        }
        if (logoBox && p.x >= logoBox.left - 7 && p.x <= logoBox.right + 7 && p.y >= logoBox.top - 7 && p.y <= logoBox.bottom + 21) continue;
        if (site === 'gso' && width > 768 && p.x < 79) continue;
        if (site === 'estrada' && width > 768 && p.x < 79) continue;
        let palette = defaultPalette;
        if (site === 'gso' && (p.y >= footerTop || (heroBox && p.y >= heroBox.top && p.y < heroBox.top + heroBox.height * .54))) palette = 'champagne';
        if (site === 'tower' && notice && p.y > notice.top && p.y < notice.bottom) palette = 'ice';
        const sprite = sprites.get(palette)[p.plane.flake ? 1 : 0];
        ink.globalAlpha = p.opacity * (moving ? 1 : .55);
        ink.save();
        ink.translate(p.x, p.y);
        if (p.plane.flake) ink.rotate(p.angle);
        ink.drawImage(sprite, -p.size / 2, -p.size / 2, p.size, p.size);
        ink.restore();
      }
      ink.globalAlpha = 1;
    }

    function tick(time) {
      const seconds = lastTime ? Math.min((time - lastTime) / 1000, .05) : 0;
      lastTime = time;
      draw(seconds, true);
      frame = requestAnimationFrame(tick);
    }

    function syncMotion() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      canvas.dataset.motion = document.hidden || reduceMotion.matches ? 'paused' : 'playing';
      if (canvas.dataset.motion === 'playing') frame = requestAnimationFrame(tick);
      else draw(0, false);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', () => { if (reduceMotion.matches) draw(0, false); }, { passive: true });
    document.addEventListener('visibilitychange', syncMotion);
    reduceMotion.addEventListener('change', syncMotion);
    resize();
    syncMotion();
  }

  mountBrand();
  restrictPreviewForms();
  mountSnow();
})();
