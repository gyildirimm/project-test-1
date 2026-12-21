(function () {
  'use strict';

  var STORAGE_KEY = 'todos';

  var form = document.getElementById('todo-form');
  var input = document.getElementById('todo-input');
  var list = document.getElementById('todo-list');
  var counter = document.getElementById('counter');
  var empty = document.getElementById('empty');

  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!Array.isArray(data)) return [];
      return data
        .filter(function (t) {
          return t && typeof t.text === 'string' && t.id !== undefined && t.id !== null;
        })
        .map(function (t) {
          return { id: t.id, text: t.text, done: t.done === true };
        });
    } catch (e) {
      return [];
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) { /* storage unavailable or full: keep working in memory */ }
  }

  var todos = load();

  function newId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function render() {
    list.textContent = '';
    todos.forEach(function (todo) {
      var li = document.createElement('li');
      li.className = 'todo-item' + (todo.done ? ' done' : '');

      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = todo.done;
      cb.id = 'todo-' + todo.id;
      cb.addEventListener('change', function () {
        todo.done = cb.checked;
        save();
        render();
        var again = document.getElementById('todo-' + todo.id);
        if (again) again.focus();
      });

      var label = document.createElement('label');
      label.className = 'todo-text';
      label.htmlFor = cb.id;
      label.textContent = todo.text;

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'delete-btn';
      del.textContent = 'Delete';
      del.setAttribute('aria-label', 'Delete: ' + todo.text);
      del.addEventListener('click', function () {
        todos = todos.filter(function (t) { return t !== todo; });
        save();
        render();
        input.focus();
      });

      li.append(cb, label, del);
      list.appendChild(li);
    });

    var remaining = todos.filter(function (t) { return !t.done; }).length;
    counter.textContent = remaining + (remaining === 1 ? ' item left' : ' items left');
    empty.hidden = todos.length > 0;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) {
      input.value = '';
      input.focus();
      return;
    }
    todos.push({ id: newId(), text: text, done: false });
    save();
    input.value = '';
    render();
    input.focus();
  });

  render();
})();
