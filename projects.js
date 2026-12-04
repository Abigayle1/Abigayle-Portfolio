const filters = document.querySelector('.project-filters');
const buttons = [...filters.querySelectorAll('button')];
const cards = document.querySelectorAll('[data-project-category]');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    for (const card of cards) {
      card.hidden = category !== 'all' && card.dataset.projectCategory !== category;
    }
    for (const filter of buttons) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }
  });
}
filters.hidden = false;
