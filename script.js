// Language switcher
const buttons = document.querySelectorAll('.lang-switch button');
const elements = document.querySelectorAll('[data-en], [data-ru], [data-fr]');

function setLang(lang) {
  document.documentElement.lang = lang;
  elements.forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) el.textContent = text;
  });
  buttons.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  localStorage.setItem('lang', lang);
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});

// Auto-detect language on first visit
const saved = localStorage.getItem('lang');
const userLang = (navigator.language || 'en').slice(0, 2);
const initial = saved || (['ru', 'fr'].includes(userLang) ? userLang : 'en');
setLang(initial);
