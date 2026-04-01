const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 70);
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealElements.forEach((el) => observer.observe(el));

const links = document.querySelectorAll('a[href^="#"]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');
const sections = document.querySelectorAll('main section[id]');
const cleanBar = document.getElementById('cleanBar');
const cleanStatus = document.getElementById('cleanStatus');

const controlMap = {
  chipMouse: document.getElementById('chipMouse'),
  chipSpace: document.getElementById('chipSpace'),
  chipArrow: document.getElementById('chipArrow'),
};

function setActiveControl(id) {
  Object.values(controlMap).forEach((el) => {
    if (!el) {
      return;
    }
    el.classList.remove('active');
  });

  const target = controlMap[id];

  if (target) {
    target.classList.add('active');
    globalThis.setTimeout(() => target.classList.remove('active'), 280);
  }
}

function updateCleanProgress() {
  const doc = document.documentElement;
  const scrollable = doc.scrollHeight - globalThis.innerHeight;
  const ratio = scrollable > 0 ? globalThis.scrollY / scrollable : 0;
  const percent = Math.min(100, Math.max(0, Math.round(ratio * 100)));

  if (cleanBar) {
    cleanBar.style.width = `${percent}%`;
  }

  if (cleanStatus) {
    cleanStatus.textContent = `Nivel de limpeza: ${percent}%`;
  }
}

function updateActiveNav() {
  let activeId = '';

  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;

    if (globalThis.scrollY >= top && globalThis.scrollY < bottom) {
      activeId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const target = link.getAttribute('href')?.slice(1);
    link.classList.toggle('active', target === activeId);
  });
}

links.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

if (controlMap.chipMouse) {
  controlMap.chipMouse.addEventListener('click', () => setActiveControl('chipMouse'));
}

if (controlMap.chipSpace) {
  controlMap.chipSpace.addEventListener('click', () => setActiveControl('chipSpace'));
}

if (controlMap.chipArrow) {
  controlMap.chipArrow.addEventListener('click', () => setActiveControl('chipArrow'));
}

globalThis.addEventListener('mousedown', () => setActiveControl('chipMouse'));

globalThis.addEventListener('keydown', (event) => {
  if (event.code === 'Space') {
    setActiveControl('chipSpace');
  }

  if (event.code === 'ArrowUp') {
    setActiveControl('chipArrow');
  }
});

globalThis.addEventListener('scroll', () => {
  updateCleanProgress();
  updateActiveNav();
});

updateCleanProgress();
updateActiveNav();
