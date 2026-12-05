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
    instagram: 'https://www.instagram.com/studio_wine_/',
    linkedin: 'https://www.linkedin.com/company/studiowinedesign/',
    facebook: 'https://www.facebook.com/studio.winedesign',
    email: 'mailto:studio.winedesign@gmail.com',
    youtube: 'https://www.youtube.com/@studio_wine'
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
}
