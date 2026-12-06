const gallery = document.getElementById('hero-photos');
const photos = [...gallery.querySelectorAll('img')];
const caption = document.getElementById('hero-photo-caption');
const number = document.getElementById('photo-count');
const play = document.getElementById('photo-play');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let playing = !motionPreference.matches;
let timer;

function showPhoto(index, announce = false) {
  photos[current].classList.remove('is-current');
  photos[current].setAttribute('aria-hidden', 'true');
  current = (index + photos.length) % photos.length;
  photos[current].classList.add('is-current');
  photos[current].removeAttribute('aria-hidden');
  caption.setAttribute('aria-live', announce ? 'polite' : 'off');
  caption.textContent = photos[current].dataset.caption;
  number.textContent = (current + 1) + ' / ' + photos.length;
}

function schedule() {
  clearTimeout(timer);
  if (!playing || document.hidden || gallery.matches(':hover, :focus-within')) return;
  timer = setTimeout(() => {
    showPhoto(current + 1);
    schedule();
  }, 6500);
}

function setPlaying(value) {
  playing = value;
  play.textContent = playing ? 'Pause photos' : 'Play photos';
  schedule();
}

function step(direction) {
  setPlaying(false);
  showPhoto(current + direction, true);
}

document.getElementById('photo-previous').addEventListener('click', () => step(-1));
document.getElementById('photo-next').addEventListener('click', () => step(1));
play.addEventListener('click', () => setPlaying(!playing));
gallery.addEventListener('pointerenter', schedule);
gallery.addEventListener('pointerleave', schedule);
gallery.addEventListener('focusin', schedule);
gallery.addEventListener('focusout', () => setTimeout(schedule, 0));
document.addEventListener('visibilitychange', schedule);
motionPreference.addEventListener('change', event => {
  if (event.matches) setPlaying(false);
});
gallery.querySelector('.photo-controls').hidden = false;
setPlaying(playing);
