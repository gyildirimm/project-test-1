"use client";

import { useEffect, useState } from "react";
import { todayKey } from "@/lib/dates";
import { Todo, loadTodos, newId, saveTodos } from "@/lib/todos";
import DayPicker from "./DayPicker";
import TodoItem from "./TodoItem";
import styles from "./todo.module.css";

export default function TodoApp() {
  // Browser-only state is filled in after mount to avoid hydration mismatches.
  const [ready, setReady] = useState(false);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [today, setToday] = useState("");
  const [selected, setSelected] = useState("");
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const t = todayKey();
    setToday(t);
    setSelected(t); // selected day is not persisted: always defaults to today
    setTodos(loadTodos());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) saveTodos(todos);
  }, [todos, ready]);

  // Keep in sync with other tabs.
  useEffect(() => {
    const onStorage = () => setTodos(loadTodos());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  if (!ready) {
    return (
      <div className={styles.container}>
        <h1 className={styles.heading}>Daily Todos</h1>
        <p role="status">Loading…</p>
      </div>
    );
  }

  const visible = todos.filter((t) => t.date === selected);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError("Please enter a title.");
      return;
    }
    setTodos((prev) => [...prev, { id: newId(), title: trimmed, done: false, date: selected }]);
    setTitle("");
    setError("");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Daily Todos</h1>
      <DayPicker selected={selected} today={today} onSelect={setSelected} />

      <form className={styles.addForm} onSubmit={add} noValidate>
        <label htmlFor="new-todo" className="sr-only">New todo</label>
        <input
          id="new-todo"
          className={styles.textInput}
          placeholder="Add a todo for this day…"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError(""); }}
          aria-invalid={!!error}
          aria-describedby={error ? "new-todo-error" : undefined}
        />
        <button type="submit" className={styles.primary}>Add</button>
      </form>
      {error && <p id="new-todo-error" role="alert" className={styles.error}>{error}</p>}

      {visible.length === 0 ? (
        <p className={styles.empty}>No todos for this day.</p>
      ) : (
        <ul className={styles.list} aria-label="Todos for selected day">
          {visible.map((t) => (
            <TodoItem
              key={t.id}
              todo={t}
              onToggle={(id) => setTodos((p) => p.map((x) => (x.id === id ? { ...x, done: !x.done } : x)))}
              onUpdate={(id, newTitle) => setTodos((p) => p.map((x) => (x.id === id ? { ...x, title: newTitle } : x)))}
              onDelete={(id) => setTodos((p) => p.filter((x) => x.id !== id))}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
