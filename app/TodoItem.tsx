"use client";

import { useState } from "react";
import type { Todo } from "@/lib/todos";
import styles from "./todo.module.css";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const save = () => {
    const title = draft.trim();
    if (!title) return;
    onUpdate(todo.id, title);
    setEditing(false);
  };
  const cancel = () => {
    setDraft(todo.title);
    setEditing(false);
  };

  if (editing) {
    return (
      <li className={styles.item}>
        <form
          className={styles.editForm}
          onSubmit={(e) => { e.preventDefault(); save(); }}
          onKeyDown={(e) => { if (e.key === "Escape") cancel(); }}
        >
          <label className="sr-only" htmlFor={`edit-${todo.id}`}>Edit title</label>
          <input
            id={`edit-${todo.id}`}
            className={styles.textInput}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoFocus
            aria-invalid={!draft.trim()}
          />
          <button type="submit" disabled={!draft.trim()}>Save</button>
          <button type="button" onClick={cancel}>Cancel</button>
        </form>
      </li>
    );
  }

  return (
    <li className={styles.item}>
      <label className={styles.check}>
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span className={todo.done ? styles.done : undefined}>{todo.title}</span>
      </label>
      <button
        type="button"
        onClick={() => { setDraft(todo.title); setEditing(true); }}
        aria-label={`Edit "${todo.title}"`}
      >
        Edit
      </button>
      <button
        type="button"
        className={styles.danger}
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.title}"`}
      >
        Delete
      </button>
    </li>
  );
}
