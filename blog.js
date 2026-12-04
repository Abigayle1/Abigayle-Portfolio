const controls = document.querySelector('.blog-controls');
const filters = [...controls.querySelectorAll('button[data-category]')];
const search = controls.querySelector('input');
const status = controls.querySelector('.blog-status');
const posts = [...document.querySelectorAll('.blog-post')];
let category = 'all';

function updatePosts() {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  for (const post of posts) {
    const matchesCategory = category === 'all' || post.dataset.category.split(' ').includes(category);
    post.hidden = !(matchesCategory && post.textContent.toLowerCase().includes(query));
    shown += Number(!post.hidden);
  }
  status.textContent = shown ? '' : 'No posts match your search or category.';
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    category = filter.dataset.category;
    for (const button of filters) {
      button.setAttribute('aria-pressed', String(button === filter));
    }
    updatePosts();
  });
}
search.addEventListener('input', updatePosts);
controls.hidden = false;
