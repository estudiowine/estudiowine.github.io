// Visor de imágenes para las páginas de proyecto.
// Clic en una foto de la galería: se abre en grande. Flechas o teclado para navegar, Esc o clic fuera para cerrar.
{
  const imgs = [...document.querySelectorAll('.gal img')];
  if (imgs.length) {
    if (!document.getElementById('lb-style')) {
      // Estilos del visor incluidos aquí para que funcione aunque el navegador tenga guardada una versión vieja del CSS.
      const st = document.createElement('style');
      st.id = 'lb-style';
      st.textContent = `.gal img{cursor:zoom-in}
.gal img:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.lb{position:fixed;inset:0;z-index:100;background:rgba(15,15,15,.94);display:flex;align-items:center;justify-content:center}
.lb[hidden]{display:none}
.lb .lb-img{display:block;width:auto;height:auto;max-width:calc(100vw - 144px);max-height:calc(100vh - 112px);object-fit:contain;cursor:default;user-select:none}
.lb-btn{position:absolute;width:48px;height:48px;display:grid;place-items:center;background:none;border:0;color:#fff;opacity:.8;cursor:pointer;border-radius:50%}
.lb-btn:hover,.lb-btn:focus-visible{opacity:1;background:rgba(255,255,255,.1);outline:none}
.lb-btn[hidden]{display:none}
.lb-btn svg{width:28px;height:28px}
.lb-close{top:12px;right:12px}
.lb-prev{left:12px;top:50%;transform:translateY(-50%)}
.lb-next{right:12px;top:50%;transform:translateY(-50%)}
.lb-count{position:absolute;bottom:18px;left:0;right:0;text-align:center;color:#fff;opacity:.7;font:13px "Lato",sans-serif}
@media(max-width:600px){.lb .lb-img{max-width:calc(100vw - 16px);max-height:calc(100vh - 128px)}.lb-prev,.lb-next{top:auto;bottom:6px;transform:none}.lb-prev{left:8px}.lb-next{right:8px}}`;
      document.head.append(st);
    }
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
      box.querySelector('.lb-close').focus({ preventScroll: true });
    };
    const close = () => {
      box.hidden = true;
      big.removeAttribute('src');
      document.documentElement.style.overflow = '';
      if (lastFocus) lastFocus.focus({ preventScroll: true });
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
