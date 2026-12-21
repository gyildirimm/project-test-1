import { isDateKey } from "./dates";

export interface Todo {
  id: string;
  title: string;
  done: boolean;
  /** YYYY-MM-DD */
  date: string;
}

export const STORAGE_KEY = "todos.v1";

export function loadTodos(): Todo[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (t): t is Todo =>
        !!t &&
        typeof t.id === "string" &&
        typeof t.title === "string" &&
        typeof t.done === "boolean" &&
        typeof t.date === "string" &&
        isDateKey(t.date),
    );
  } catch {
    return [];
  }
}

export function saveTodos(todos: Todo[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    /* storage full or unavailable: ignore */
  }
}

export function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
