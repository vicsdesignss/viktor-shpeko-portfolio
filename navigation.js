const views = [...document.querySelectorAll('[data-view]')];
const sectionNames = ['works', 'services', 'contacts', 'about'];
function showView() {
  const name = location.hash.slice(1);
  const target = views.find(view => view.dataset.view === name) || views[0];
  for (const view of views) view.hidden = view !== target;
  document.title = ({collegi: 'Collegi', 'altai-vogue-camp': 'Altai Vogue Camp'})[name] || 'Виктор Шпеко — портфолио';
  if (sectionNames.includes(name)) document.getElementById(name).scrollIntoView();
  else window.scrollTo(0, 0);
}
for (const card of document.querySelectorAll('a[data-name^="Проект /"]')) {
  card.addEventListener('click', event => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) history.replaceState(null, '', '#works');
  });
}
window.addEventListener('hashchange', showView);
showView();
