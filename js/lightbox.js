// Visor de imágenes para las páginas de proyecto.
// Clic en una foto de la galería: se abre en grande. Flechas o teclado para navegar, Esc o clic fuera para cerrar.
{
  const imgs = [...document.querySelectorAll('.gal img')];
  if (imgs.length) {
    const box = document.createElement('div');
    box.className = 'lb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Imagen ampliada');
    box.hidden = true;
    const arrow = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${d}"/></svg>`;
    box.innerHTML = `
      <img class="lb-img" alt="">
      <button class="lb-btn lb-close" aria-label="Cerrar">${arrow('M6 6l12 12M18 6 6 18')}</button>
      <button class="lb-btn lb-prev" aria-label="Imagen anterior">${arrow('m15 5-7 7 7 7')}</button>
      <button class="lb-btn lb-next" aria-label="Imagen siguiente">${arrow('m9 5 7 7-7 7')}</button>
      <div class="lb-count"></div>`;
    document.body.append(box);

    const big = box.querySelector('.lb-img');
    const count = box.querySelector('.lb-count');
    const multi = imgs.length > 1;
    box.querySelector('.lb-prev').hidden = !multi;
    box.querySelector('.lb-next').hidden = !multi;
    let i = 0, lastFocus = null;

    const show = n => {
      i = (n + imgs.length) % imgs.length;
      big.src = imgs[i].currentSrc || imgs[i].src;
      big.alt = imgs[i].alt;
      count.textContent = multi ? `${i + 1} / ${imgs.length}` : '';
    };
    const open = n => {
      lastFocus = document.activeElement;
      show(n);
      box.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      box.querySelector('.lb-close').focus();
    };
    const close = () => {
      box.hidden = true;
      big.removeAttribute('src');
      document.documentElement.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    };

    imgs.forEach((im, n) => {
      im.tabIndex = 0;
      im.setAttribute('role', 'button');
      im.addEventListener('click', () => open(n));
      im.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(n); } });
    });
    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); show(i - 1); });
    box.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); show(i + 1); });
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.addEventListener('keydown', e => {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft' && multi) show(i - 1);
      else if (e.key === 'ArrowRight' && multi) show(i + 1);
    });

    // Deslizar con el dedo en el celular
    let x0 = null;
    box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', e => {
      if (x0 === null || !multi) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
      x0 = null;
    });
  }
}
