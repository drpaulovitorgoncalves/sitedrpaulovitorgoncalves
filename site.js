{
  const root = document.documentElement;
  const sizes = [17, 19, 21, 23, 25];
  let i = 1;
  try { const s = +localStorage.getItem('fs'); if (sizes.includes(s)) i = sizes.indexOf(s); } catch (e) {}
  const apply = () => { root.style.setProperty('--fs', sizes[i] + 'px'); try { localStorage.setItem('fs', sizes[i]); } catch (e) {} };
  apply();
  document.getElementById('fs-up').addEventListener('click', () => { if (i < sizes.length - 1) { i++; apply(); } });
  document.getElementById('fs-down').addEventListener('click', () => { if (i > 0) { i--; apply(); } });

  const btn = document.getElementById('zap-btn');
  const menu = document.getElementById('zap-menu');
  const toggle = open => { menu.hidden = !open; btn.setAttribute('aria-expanded', open); if (open) menu.querySelector('a').focus(); };
  btn.addEventListener('click', () => toggle(menu.hidden));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { toggle(false); btn.focus(); } });
  document.addEventListener('click', e => { if (!menu.hidden && !e.target.closest('.fab')) toggle(false); });
}
