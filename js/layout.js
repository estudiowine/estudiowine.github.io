// Menú, footer e íconos compartidos por todas las páginas.
// Para cambiar un link o el menú, se edita solo este archivo.
{
  const ICON = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M8 10.5V17M8 7.2v.1M11.5 17v-6.5M11.5 13.2c0-1.6 1-2.7 2.5-2.7s2.4 1 2.4 2.7V17"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M15.5 8H14a2 2 0 0 0-2 2v11M9.5 13h6"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 7 8.5-7"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor" stroke="none"/></svg>'
  };
  const LINKS = {
    instagram: 'https://www.instagram.com/studiowinearq/',
    linkedin: 'https://www.linkedin.com/company/studiowinearq/',
    facebook: 'https://www.facebook.com/studiowinearq',
    email: 'mailto:studio.winedesign@gmail.com',
    youtube: 'https://www.youtube.com/@studiowinearq'
  };
  const PAGES = [['inicio','index.html','Inicio'],['proyectos','proyectos.html','Proyectos'],['equipo','equipo.html','Equipo'],['contacto','contacto.html','Contacto']];
  const current = document.body.dataset.page;
  const root = document.body.dataset.root || '';
  const ext = k => k === 'email' ? '' : ' target="_blank" rel="noopener"';

  // Íconos dentro del contenido (página de contacto)
  for (const box of document.querySelectorAll('[data-icons]')) {
    box.innerHTML = box.dataset.icons.split(',').map(k =>
      `<a href="${LINKS[k]}"${ext(k)} aria-label="${k}">${ICON[k]}</a>`).join('');
  }

  const hdr = document.createElement('header');
  hdr.className = 'hdr';
  hdr.innerHTML = `<a class="brand" href="${root}index.html">Wine Design Studio</a>
    <button class="menu-btn" aria-label="Abrir menú" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <ul class="nav">${PAGES.map(([id, href, label]) =>
      `<li><a href="${root}${href}"${id === current ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul>`;
  document.body.prepend(hdr);

  const foot = document.createElement('footer');
  foot.innerHTML = `<div class="foot">Wine Design Studio - Est. 2021</div>
    <div class="social">${['instagram','linkedin','facebook','email'].map(k =>
      `<a href="${LINKS[k]}"${ext(k)} aria-label="${k}">${ICON[k]}</a>`).join('')}</div>`;
  document.body.append(foot);

  const nav = hdr.querySelector('.nav'), btn = hdr.querySelector('.menu-btn');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    hdr.classList.toggle('solid', open || scrollY > 40);
  });
  const onScroll = () => hdr.classList.toggle('solid', scrollY > 40 || nav.classList.contains('open'));
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menú sobre la foto de portada: negro si la foto es clara arriba, blanco si es oscura.
  // Se mide por separado la zona del nombre (izquierda) y la del menú (derecha).
  const hero = document.querySelector('.hero');
  const bgUrl = hero && (getComputedStyle(hero).backgroundImage.match(/url\(["']?(.*?)["']?\)/) || [])[1];
  if (bgUrl) {
    const pic = new Image();
    pic.onload = () => {
      const brand = hdr.querySelector('.brand');
      const measure = () => {
        const W = hero.clientWidth, H = hero.clientHeight, w = pic.naturalWidth, h = pic.naturalHeight;
        const s = Math.max(W / w, H / h);                 // background-size: cover
        const ox = (w * s - W) / 2, oy = (h * s - H) / 2; // background-position: center
        const bandH = hdr.offsetHeight;
        const zone = (x0, x1) => {                        // brillo medio (0–255) de una franja visible
          const c = document.createElement('canvas');
          c.width = 40; c.height = 6;
          const g = c.getContext('2d', { willReadFrequently: true });
          g.drawImage(pic, (x0 + ox) / s, oy / s, (x1 - x0) / s, bandH / s, 0, 0, 40, 6);
          const d = g.getImageData(0, 0, 40, 6).data;
          let sum = 0;
          for (let k = 0; k < d.length; k += 4) sum += 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2];
          return sum / (d.length / 4);
        };
        const r = (btn.offsetParent ? btn : nav).getBoundingClientRect();
        const brandLight = zone(0, Math.min(W, brand.getBoundingClientRect().right + 16)) > 150;
        const navLight = zone(Math.max(0, Math.min(r.left, W - 60) - 16), W) > 150;
        hdr.classList.toggle('brand-dark', brandLight);
        hdr.classList.toggle('nav-dark', navLight);
        hero.classList.toggle('hero-light', brandLight || navLight);
      };
      measure();
      addEventListener('resize', measure);
    };
    pic.src = bgUrl;
  }
}
