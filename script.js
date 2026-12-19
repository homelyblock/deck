const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const count = document.querySelector('.count');
const countObserver = new IntersectionObserver((entries, observer) => {
  if (!entries[0].isIntersecting || !count) return;
  const target = Number(count.dataset.count);
  const start = performance.now();
  const duration = 1100;
  const animate = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    count.textContent = String(Math.floor(progress * target));
    if (progress < 1) requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
  observer.unobserve(count);
}, { threshold: 0.6 });

if (count) countObserver.observe(count);

const videoFrame = document.querySelector('.video-frame');
const video = videoFrame?.querySelector('video');
const videoPlay = videoFrame?.querySelector('.video-play');

videoPlay?.addEventListener('click', () => {
  if (!video) return;
  if (video.paused) {
    video.play().then(() => videoFrame.classList.add('is-playing')).catch(() => {});
  } else {
    video.pause();
    videoFrame.classList.remove('is-playing');
  }
});

video?.addEventListener('ended', () => videoFrame?.classList.remove('is-playing'));
