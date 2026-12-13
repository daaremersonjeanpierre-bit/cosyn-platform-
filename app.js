
// ==================== STORAGE ====================
const STORAGE_KEY = 'moteur_qr_data';

const DEFAULT_DATA = [
  { id: 1, question: "Comment créer un site web ?", answer: "Il faut apprendre HTML, CSS et JavaScript, puis choisir un hébergement.", category: "Informatique" },
  { id: 2, question: "Quelle est la capitale de la France ?", answer: "Paris est la capitale de la France.", category: "Géographie" },
  { id: 3, question: "Qu'est-ce que le JavaScript ?", answer: "Le JavaScript est un langage de programmation principalement utilisé pour rendre les pages web interactives.", category: "Informatique" },
  { id: 4, question: "Comment apprendre à cuisiner ?", answer: "Commence par des recettes simples, suis des tutos vidéo et pratique régulièrement.", category: "Cuisine" }
];

function getData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return DEFAULT_DATA;
  }
  return JSON.parse(stored);
}

// ==================== INIT FUSE ====================
let allData = getData();
let fuse = null;
let activeCategory = null;

function buildFuse() {
  fuse = new Fuse(allData, {
    keys: [
      { name: 'question', weight: 0.6 },
      { name: 'answer', weight: 0.3 },
      { name: 'category', weight: 0.1 }
    ],
    threshold: 0.4,           // tolérance aux fautes (0 = exact, 1 = tout)
    distance: 100,
    minMatchCharLength: 2,
    ignoreLocation: true,
    includeScore: true,
    useExtendedSearch: false
  });
}

// ==================== DOM ====================
const input = document.getElementById('searchInput');
const results = document.getElementById('results');
const filtersEl = document.getElementById('filters');

// ==================== FILTRES ====================
function renderFilters() {
  const cats = ['Toutes', ...new Set(allData.map(d => d.category || 'Général'))];
  filtersEl.innerHTML = cats.map(c => {
    const val = c === 'Toutes' ? '' : c;
    const isActive = (c === 'Toutes' && !activeCategory) || c === activeCategory;
    return `<div class="chip ${isActive ? 'active' : ''}" data-cat="${escapeHtml(val)}">${escapeHtml(c)}</div>`;
  }).join('');

  filtersEl.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      activeCategory = chip.dataset.cat || null;
      renderFilters();
      doSearch();
    });
  });
}

// ==================== RECHERCHE ====================
function doSearch() {
  const q = input.value.trim();
  let items;

  if (q === '') {
    items = allData;
  } else {
    const fuseResults = fuse.search(q);
    items = fuseResults.map(r => r.item);
  }

  // Filtre catégorie
  if (activeCategory) {
    items = items.filter(i => (i.category || 'Général') === activeCategory);
  }

  displayResults(items, q);
}

// ==================== AFFICHAGE ====================
function highlight(text, query) {
  let result = escapeHtml(text);
  if (!query) return result;

  // Surligne chaque mot de la requête
  const words = query.trim().split(/\s+/).filter(w => w.length > 1);
  words.forEach(w => {
    const regex = new RegExp(`(${escapeRegex(w)})`, 'gi');
    result = result.replace(regex, '<mark>$1</mark>');
  });
  return result;
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeHtml(s) {
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

function displayResults(items, query) {
  if (items.length === 0) {
    results.innerHTML = `
      <div class="empty">
        <strong>Aucun résultat</strong>
        Essayez d'autres mots-clés${query ? ` ou vérifiez l'orthographe de "${escapeHtml(query)}"` : ''}.
      </div>
    `;
    return;
  }

  results.innerHTML = items.map(item => `
    <div class="card">
      <span class="category">${escapeHtml(item.category || 'Général')}</span>
      <h3>${highlight(item.question, query)}</h3>
      <p>${highlight(item.answer, query)}</p>
    </div>
  `).join('');
}

// ==================== EVENTS ====================
let debounce;
input.addEventListener('input', () => {
  clearTimeout(debounce);
  debounce = setTimeout(doSearch, 200);
});

input.addEventListener('keypress', e => {
  if (e.key === 'Enter') doSearch();
});

// ==================== INIT ====================
buildFuse();
renderFilters();
doSearch();