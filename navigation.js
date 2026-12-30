// Native section links and the disclosure remain usable without JavaScript.
const toc = document.querySelector('aside details');
const compact = matchMedia('(max-width: 800px), (max-height: 520px)');
const links = Array.from(toc.querySelectorAll('a'));
const chapters = links.map(link => document.querySelector(link.hash));
let previous;

function highlight() {
  const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = end ? links.length - 1 :
    Math.max(0, chapters.filter(chapter => chapter.getBoundingClientRect().top <= 132).length - 1);
  if (previous === links[current]) return;
  previous?.removeAttribute('aria-current');
  previous = links[current];
  previous.setAttribute('aria-current', 'location');
}

function setLayout() {
  toc.open = !compact.matches;
  highlight();
}

toc.addEventListener('click', event => {
  if (compact.matches && event.target.closest('a')) toc.open = false;
});
setLayout();
compact.addEventListener('change', setLayout);
window.addEventListener('scroll', highlight, { passive: true });
window.addEventListener('resize', highlight);
