// The menu is the app's small horizon: the sun moves through the day while
// the page scrolls, and the bar takes the colour of the sky it is in.
const bar = document.querySelector('.day');
const sun = bar.querySelector('.sun-small');
const moon = bar.querySelector('.moon-small');
const line = bar.querySelector('.way');
const links = [...bar.querySelectorAll('a')];
const parts = links.map((a) => document.querySelector(a.getAttribute('href')));
const stops = JSON.parse(line.dataset.stops); // length along the path, per prayer
let waiting = false;

function follow() {
  waiting = false;
  const eye = scrollY + innerHeight * 0.45;
  const middles = parts.map((p) => p.offsetTop + p.offsetHeight / 2);
  let at = 0;
  if (eye >= middles[4]) at = 4;
  else if (eye > middles[0]) {
    const i = middles.findIndex((m) => m > eye) - 1;
    at = i + (eye - middles[i]) / (middles[i + 1] - middles[i]);
  }
  const i = Math.min(Math.floor(at), 3);
  const point = line.getPointAtLength(stops[i] + (stops[i + 1] - stops[i]) * (at - i));
  for (const body of [sun, moon]) {
    body.setAttribute('transform', `translate(${point.x} ${point.y})`);
  }
  const here = Math.max(0, parts.findLastIndex((p) => p.offsetTop <= eye));
  const name = parts[here].id;
  sun.style.opacity = name === 'isha' ? 0 : 1;
  moon.style.opacity = name === 'isha' ? 1 : 0;
  links.forEach((a, k) =>
    k === here && parts[0].offsetTop <= eye
      ? a.setAttribute('aria-current', 'true')
      : a.removeAttribute('aria-current'));
  bar.style.setProperty('--bar', `var(--${name}-ground)`);
  bar.style.setProperty('--bar-text', `var(--${name}-text)`);
}
const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(follow); } };
addEventListener('scroll', ask, { passive: true });
addEventListener('resize', ask);
follow();

const buttons = [...document.querySelectorAll('.feelings button')];
buttons.forEach((button) => button.addEventListener('click', () => {
  buttons.forEach((b) => {
    const on = b === button;
    b.setAttribute('aria-pressed', on);
    document.getElementById(b.dataset.for).classList.toggle('on', on);
  });
}));
