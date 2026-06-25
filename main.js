const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbTitle = document.getElementById('lbTitle');
const lbCat = document.getElementById('lbCat');
const lbCount = document.getElementById('lbCount');
const noResults = document.getElementById('noResults');

let visible = [];
let lbIndex = 0;

function getCards() {
  const active = document.querySelector('input[name="filter"]:checked').value;
  const q = document.getElementById('searchInput').value.toLowerCase();
  return [...document.querySelectorAll('.card')].filter(c => {
    const catOk = active === 'all' || c.dataset.cat === active;
    const qOk = !q || c.dataset.title.includes(q);
    return catOk && qOk;
  });
}

function applySearch() {
  const active = document.querySelector('input[name="filter"]:checked').value;
  const q = document.getElementById('searchInput').value.toLowerCase();
  let count = 0;
  document.querySelectorAll('.card').forEach(c => {
    const catOk = active === 'all' || c.dataset.cat === active;
    const qOk = !q || c.dataset.title.includes(q);
    const show = catOk && qOk;
    c.classList.toggle('hidden', !show);
    if (show) count++;
  });
  noResults.classList.toggle('visible', count === 0);
}

function openLb(cards, index) {
  visible = cards;
  lbIndex = index;
  updateLb();
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateLb() {
  const card = visible[lbIndex];
  const img = card.querySelector('img');
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbTitle.textContent = card.querySelector('.card-title').textContent;
  lbCat.textContent = card.dataset.cat;
  lbCount.textContent = `${lbIndex + 1} / ${visible.length}`;
}

function closeLb() {
  lb.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const cards = getCards();
    const index = cards.indexOf(card);
    if (index !== -1) openLb(cards, index);
  });
});

document.getElementById('lbClose').addEventListener('click', closeLb);
document.getElementById('lbBackdrop').addEventListener('click', closeLb);

document.getElementById('lbPrev').addEventListener('click', () => {
  lbIndex = (lbIndex - 1 + visible.length) % visible.length;
  updateLb();
});

document.getElementById('lbNext').addEventListener('click', () => {
  lbIndex = (lbIndex + 1) % visible.length;
  updateLb();
});

document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + visible.length) % visible.length; updateLb(); }
  if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % visible.length; updateLb(); }
});

document.querySelectorAll('input[name="filter"]').forEach(r => {
  r.addEventListener('change', applySearch);
});

document.getElementById('searchInput').addEventListener('input', applySearch);