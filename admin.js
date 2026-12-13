
const STORAGE_KEY = 'moteur_qr_data';

// ==================== STORAGE ====================
function getData() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ==================== DOM ====================
const form = document.getElementById('qrForm');
const editId = document.getElementById('editId');
const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const categoryEl = document.getElementById('category');
const catList = document.getElementById('catList');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const list = document.getElementById('list');
const adminSearch = document.getElementById('adminSearch');

// ==================== SUBMIT ====================
form.addEventListener('submit', e => {
  e.preventDefault();

  const id = editId.value;
  const question = questionEl.value.trim();
  const answer = answerEl.value.trim();
  const category = categoryEl.value.trim() || 'Général';

  if (!question || !answer) return;

  const data = getData();

  if (id) {
    const item = data.find(i => i.id == id);
    if (item) {
      item.question = question;
      item.answer = answer;
      item.category = category;
    }
  } else {
    const newId = data.length ? Math.max(...data.map(i => i.id)) + 1 : 1;
    data.push({ id: newId, question, answer, category });
  }

  saveData(data);
  resetForm();
  loadList();
});

// ==================== ACTIONS ====================
function editItem(id) {
  const data = getData();
  const item = data.find(i => i.id == id);
  if (!item) return;

  editId.value = item.id;
  questionEl.value = item.question;
  answerEl.value = item.answer;
  categoryEl.value = item.category || '';

  formTitle.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
    Modifier la Q/R
  `;
  submitBtn.querySelector('span').textContent = 'Enregistrer';
  cancelBtn.style.display = 'inline-flex';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteItem(id) {
  if (!confirm('Supprimer cette Q/R ?')) return;
  saveData(getData().filter(i => i.id != id));
  loadList();
}

function clearAll() {
  if (!confirm('⚠️ Supprimer TOUTES les Q/R ? Action irréversible.')) return;
  saveData([]);
  loadList();
}

function resetForm() {
  form.reset();
  editId.value = '';
  formTitle.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
    Ajouter une Q/R
  `;
  submitBtn.querySelector('span').textContent = 'Ajouter';
  cancelBtn.style.display = 'none';
}

// ==================== LISTE ====================
function updateCategories() {
  const cats = [...new Set(getData().map(d => d.category).filter(Boolean))];
  catList.innerHTML = cats.map(c => `<option value="${escapeHtml(c)}">`).join('');
}

function loadList() {
  let data = getData();
  updateCategories();

  const filter = adminSearch.value.trim().toLowerCase();
  if (filter) {
    data = data.filter(i =>
      i.question.toLowerCase().includes(filter) ||
      i.answer.toLowerCase().includes(filter) ||
      (i.category || '').toLowerCase().includes(filter)
    );
  }

  if (data.length === 0) {
    list.innerHTML = `<div class="empty"><strong>Aucune Q/R</strong>${filter ? 'ne correspond au filtre.' : 'Commence par en ajouter une ci-dessus.'}</div>`;
    return;
  }

  list.innerHTML = `
    <p class="stats">${data.length} Q/R affichée${data.length > 1 ? 's' : ''}</p>
    ${data.map(item => `
      <div class="item">
        <span class="category">${escapeHtml(item.category || 'Général')}</span>
        <h3>${escapeHtml(item.question)}