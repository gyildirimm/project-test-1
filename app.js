(function () {
  'use strict';

  var STORAGE_KEY = 'todos';
  var form = document.getElementById('todo-form');
  var input = document.getElementById('todo-input');
  var errorEl = document.getElementById('form-error');
  var listEl = document.getElementById('todo-list');
  var emptyEl = document.getElementById('empty');
  var countEl = document.getElementById('count');

  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!Array.isArray(data)) return [];
      return data.filter(function (t) {
        return t && typeof t.text === 'string' && t.text.trim() !== '';
      }).map(function (t, i) {
        return { id: String(t.id != null ? t.id : Date.now() + '-' + i), text: t.text, done: t.done === true };
      });
    } catch (e) {
      return [];
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) { /* storage unavailable or full; keep working in memory */ }
  }

  var todos = load();
  var nextId = 0;

  function newId() {
    return Date.now().toString(36) + '-' + (nextId++);
  }

  function render() {
    listEl.textContent = '';
    todos.forEach(function (todo) {
      var li = document.createElement('li');
      if (todo.done) li.className = 'done';

      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = todo.done;
      cb.id = 'todo-' + todo.id;
      cb.addEventListener('change', function () {
        todo.done = cb.checked;
        save();
        render();
        var again = document.getElementById(cb.id);
        if (again) again.focus();
      });

      var label = document.createElement('label');
      label.className = 'text';
      label.htmlFor = cb.id;
      label.style.fontWeight = 'normal';
      label.style.margin = '0';
      label.textContent = todo.text;

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'delete';
      del.textContent = 'Delete';
      del.setAttribute('aria-label', 'Delete ' + todo.text);
      del.addEventListener('click', function () {
        todos = todos.filter(function (t) { return t !== todo; });
        save();
        render();
        input.focus();
      });

      li.appendChild(cb);
      li.appendChild(label);
      li.appendChild(del);
      listEl.appendChild(li);
    });

    var remaining = todos.filter(function (t) { return !t.done; }).length;
    countEl.textContent = remaining + (remaining === 1 ? ' item' : ' items') + ' remaining';
    emptyEl.hidden = todos.length !== 0;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) {
      errorEl.hidden = false;
      input.focus();
      return;
    }
    errorEl.hidden = true;
    todos.push({ id: newId(), text: text, done: false });
    input.value = '';
    save();
    render();
    input.focus();
  });

  input.addEventListener('input', function () { errorEl.hidden = true; });

  render();
})();
