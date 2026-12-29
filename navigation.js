const legacyRoutes = ['collegi', 'altai-vogue-camp'];
const hash = location.hash.slice(1);
if (location.pathname === '/' && legacyRoutes.includes(hash)) {
  location.replace('/' + hash + '/');
}

const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelector('[data-name="Карточки проектов"]');
const empty = document.querySelector('[data-name="Пустая категория"]');
function filterProjects(filter) {
  for (const button of filters) button.setAttribute('aria-pressed', button === filter);
  const category = filter.dataset.filter;
  for (const card of projects.children) card.hidden = category !== '0' && category !== card.dataset.category;
  empty.hidden = !!projects.querySelector(':scope > :not([hidden])');
  projects.hidden = !empty.hidden;
}
if (filters.length) {
  for (const button of filters) button.onclick = () => filterProjects(button);
  filterProjects(filters[0]);
}

const slider = document.querySelector('input[type="range"]');
if (slider) {
  const modes = document.querySelectorAll('[data-mode]');
  const logos = document.querySelectorAll('[data-name="logo"] img');
  function selectMode() {
    const mode = Number(slider.value);
    slider.setAttribute('aria-valuetext', modes[mode].textContent);
    modes.forEach((button, index) => button.setAttribute('aria-pressed', index === mode));
    logos.forEach((image, index) => {
      image.parentElement.dataset.color = mode;
      image.src = 'media/' + (mode ? (index === 8 ? 'mark-' : 'mono-') : 'logo-') + index * 3 + '.png';
    });
  }
  modes.forEach((button, index) => button.onclick = () => {
    slider.value = index;
    selectMode();
  });
  slider.oninput = selectMode;
  selectMode();
}

const posters = document.querySelectorAll('button[data-name^="Постер /"]');
if (posters.length) {
  const viewer = document.createElement('dialog');
  viewer.innerHTML = '<div><img alt=""><button aria-label="Закрыть просмотр">×</button></div>';
  document.body.append(viewer);
  viewer.onclick = () => viewer.close();
  for (const poster of posters) {
    poster.onclick = () => {
      const image = viewer.querySelector('img');
      image.src = poster.querySelector('img').src;
      image.alt = poster.dataset.name;
      viewer.showModal();
    };
  }
}
