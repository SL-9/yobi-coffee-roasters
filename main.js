const navigation = document.querySelector('#navigation');
const navToggle = document.querySelector('.nav-toggle');
const mobile = window.matchMedia('(max-width: 760px)');

function setNavigation(open) {
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.querySelector('span').textContent = open ? '×' : '＋';
}

function syncNavigation() {
  setNavigation(false);
  navToggle.hidden = !mobile.matches;
}

document.querySelector('.site-header').classList.add('nav-ready');
syncNavigation();
mobile.addEventListener('change', syncNavigation);

navToggle.addEventListener('click', () => {
  setNavigation(navToggle.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  if (mobile.matches && event.target.closest('a')) {
    const section = document.getElementById(event.target.closest('a').hash.slice(1));
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
    setNavigation(false);
  }
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setNavigation(false);
    navToggle.focus();
  }
});

const filter = document.querySelector('.bean-filter');
const beans = document.querySelectorAll('#bean-list .bean-card');
const beanStatus = document.querySelector('#bean-status');

function updateBeans(announce) {
  const roast = filter.querySelector('input:checked').value;
  let visible = 0;

  for (const bean of beans) {
    bean.hidden = roast !== 'all' && roast !== bean.dataset.roast;
    if (!bean.hidden) visible += 1;
  }

  if (announce) beanStatus.textContent = `珈琲豆を${visible}件表示しています。`;
}

updateBeans(false);
filter.hidden = false;
filter.addEventListener('change', () => updateBeans(true));
window.addEventListener('pageshow', () => updateBeans(false));
