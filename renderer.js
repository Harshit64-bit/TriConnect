const buttons = [...document.querySelectorAll('.nav-button[data-app]')];
const views = [...document.querySelectorAll('.service-view')];
const title = document.getElementById('page-title');
const loading = document.getElementById('loading');
const loadingName = document.getElementById('loading-name');
const services = {
  instagram: { title:'Instagram', subtitle:'Photos, reels and messages' },
  whatsapp: { title:'WhatsApp', subtitle:'Chats and calls on WhatsApp Web' },
  telegram: { title:'Telegram', subtitle:'Cloud chats and channels' }
};
let activeApp = 'instagram';
const loaded = new Set();

function showApp(name) {
  if (!services[name]) return;
  activeApp = name;
  buttons.forEach(b => b.classList.toggle('active', b.dataset.app === name));
  views.forEach(v => v.classList.toggle('visible', v.id === name));
  title.textContent = services[name].title;
  document.getElementById('page-subtitle').textContent = services[name].subtitle;
  loadingName.textContent = services[name].title;
  loading.classList.toggle('show', !loaded.has(name));
}
buttons.forEach(b => b.addEventListener('click', () => showApp(b.dataset.app)));
views.forEach(v => {
  v.addEventListener('did-finish-load', () => { loaded.add(v.id); if (v.id === activeApp) loading.classList.remove('show'); });
  v.addEventListener('did-fail-load', e => { if (e.errorCode !== -3 && v.id === activeApp) loading.classList.remove('show'); });
  v.addEventListener('new-window', e => window.triConnect.openExternal(e.url));
});

document.getElementById('minimize').addEventListener('click', () => window.triConnect.minimize());
document.getElementById('maximize').addEventListener('click', () => window.triConnect.maximize());
document.getElementById('close').addEventListener('click', () => window.triConnect.close());

const settingsButton = document.getElementById('settings-button');
const settingsClose = document.getElementById('settings-close');
const backdrop = document.getElementById('settings-backdrop');
const slider = document.getElementById('theme-slider');
const thumb = document.getElementById('theme-thumb');
const currentLabel = document.getElementById('theme-current');
const themeNames = ['Dark', 'System default', 'Light'];
let themeIndex = 1;

function systemTheme() {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function applyTheme(index, save = true) {
  themeIndex = Math.max(0, Math.min(2, index));
  const theme = themeIndex === 0 ? 'dark' : themeIndex === 2 ? 'light' : systemTheme();
  document.body.dataset.theme = theme;
  thumb.style.left = `${themeIndex * 50}%`;
  currentLabel.textContent = themeNames[themeIndex];
  slider.setAttribute('aria-valuenow', String(themeIndex));
  slider.setAttribute('aria-valuetext', themeNames[themeIndex]);
  if (save) localStorage.setItem('triconnect-theme', String(themeIndex));
}
function setFromPointer(event) {
  const rect = slider.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  applyTheme(Math.round(ratio * 2));
}
let dragging = false;
slider.addEventListener('pointerdown', event => {
  dragging = true;
  slider.setPointerCapture(event.pointerId);
  setFromPointer(event);
});
slider.addEventListener('pointermove', event => { if (dragging) setFromPointer(event); });
slider.addEventListener('pointerup', () => { dragging = false; });
slider.addEventListener('pointercancel', () => { dragging = false; });
slider.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') { event.preventDefault(); applyTheme(themeIndex - 1); }
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') { event.preventDefault(); applyTheme(themeIndex + 1); }
  if (event.key === 'Home') { event.preventDefault(); applyTheme(0); }
  if (event.key === 'End') { event.preventDefault(); applyTheme(2); }
});
function openSettings(){ document.body.classList.add('settings-open'); }
function closeSettings(){ document.body.classList.remove('settings-open'); }
settingsButton.addEventListener('click', openSettings);
settingsClose.addEventListener('click', closeSettings);
backdrop.addEventListener('click', closeSettings);
const savedTheme = localStorage.getItem('triconnect-theme');
applyTheme(savedTheme === null ? 1 : Number(savedTheme), false);
if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
    if (themeIndex === 1) applyTheme(1, false);
  });
}
showApp('instagram');
