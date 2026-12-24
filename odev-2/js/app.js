const input = document.getElementById('task');
const list = document.getElementById('list');
const STORAGE_KEY = 'todos';

function save() {
  const todos = [...list.children].map(li => ({
    text: li.firstChild.textContent,
    done: li.classList.contains('checked'),
  }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function toggleDone(li) {
  li.classList.toggle('checked');
  save();
}

function removeElement(li) {
  li.remove();
  save();
}

function addElement(text, done = false) {
  const li = document.createElement('li');
  if (done) li.classList.add('checked');

  const label = document.createElement('span');
  label.textContent = text;

  const close = document.createElement('span');
  close.className = 'close';
  close.textContent = '×';
  close.addEventListener('click', event => {
    event.stopPropagation();
    removeElement(li);
  });

  li.append(label, close);
  li.addEventListener('click', () => toggleDone(li));
  list.appendChild(li);
}

function showToast(type) {
  if (window.jQuery) window.jQuery(`.toast.${type}`).toast('show');
}

function newElement() {
  const text = input.value.trim();
  if (!text) {
    showToast('error');
    return;
  }
  addElement(text);
  save();
  input.value = '';
  showToast('success');
}

input.addEventListener('keydown', event => {
  if (event.key === 'Enter') newElement();
});

const saved = localStorage.getItem(STORAGE_KEY);
const initial = saved
  ? JSON.parse(saved)
  : [...list.children].map(li => ({ text: li.textContent.trim(), done: false }));
list.innerHTML = '';
initial.forEach(t => addElement(t.text, t.done));
