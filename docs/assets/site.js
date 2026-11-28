'use strict';
const root = document.documentElement;
root.classList.add('js');
const theme = document.getElementById('theme');
const menu = document.getElementById('menu');
const nav = document.getElementById('navigation');
let storedTheme;
try { storedTheme = localStorage.getItem('aa-theme'); } catch {}
function setTheme(value) {
  root.dataset.theme = value;
  theme.setAttribute('aria-label', 'Switch to ' + (value === 'dark' ? 'light' : 'dark') + ' theme');
  document.querySelector('meta[name="theme-color"]').content = value === 'dark' ? '#17191b' : '#ffffff';
}
setTheme(storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
theme.hidden = false;
theme.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('aa-theme', next); } catch {}
});
menu.hidden = false;
function setMenu(open) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); menu.textContent = open ? 'Close' : 'Menu'; }
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
const filters = document.getElementById('filters');
const search = document.getElementById('search');
const items = Array.from(document.querySelectorAll('#articles article'));
let category = 'all';
function render() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const item of items) {
    const visible = (category === 'all' || item.dataset.category.split(/\s+/).includes(category)) && item.textContent.toLowerCase().includes(query);
    item.hidden = !visible;
    if (visible) count++;
  }
  document.getElementById('empty').hidden = count !== 0;
  document.getElementById('results').textContent = count + ' matching articles';
}
filters.hidden = false;
filters.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
  category = button.dataset.filter;
  filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  render();
}));
search.addEventListener('input', render);
render();
// Topic shortcuts select the archive filter before scrolling.
document.querySelectorAll('[data-archive-filter]').forEach(link => link.addEventListener('click', () => {
  const button = Array.from(filters.querySelectorAll('button')).find(b => b.dataset.filter === link.dataset.archiveFilter);
  if (button) { search.value = ''; button.click(); }
}));

// Native details are keyboard accessible, and topic deep links open the relevant content.
function revealTarget(hash) {
  if (!hash || hash === '#') return;
  let id; try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
  const target = document.getElementById(id);
  if (!target) return;
  const panel = target.matches('details') ? target : target.querySelector('details.topic-details') || target.closest('details');
  if (panel) panel.open = true;
  nav.querySelectorAll('a[href^="#"]').forEach(a => {
    const current = a.hash === hash || (a.hash === '#categories' && !!target.closest('.topic-list'));
    if (current) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
  });
}
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  if (link) revealTarget(link.hash);
});
window.addEventListener('hashchange', () => revealTarget(location.hash));
revealTarget(location.hash);
