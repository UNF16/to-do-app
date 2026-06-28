import type { Todo } from "../types/todo";

const STORAGE_KEY = "todos";

function getAllTodos(): Todo[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as Todo[];
}

function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export async function getTodos(userId: string): Promise<Todo[]> {
  // Simulacion latencia red
  await new Promise((resolve) => setTimeout(resolve, 400));
  return getAllTodos().filter((t) => t.userId === userId);
}

export async function addTodo(text: string, userId: string): Promise<Todo> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const todos = getAllTodos();
  const newTodo: Todo = {
    id: crypto.randomUUID(),
    text,
    completed: false,
    userId,
  };
  todos.push(newTodo);
  saveTodos(todos);
  return newTodo;
}

export async function toggleTodo(id: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const todos = getAllTodos();
  const index = todos.findIndex((t) => t.id === id);
  if (index !== -1) {
    todos[index].completed = !todos[index].completed;
    saveTodos(todos);
  }
}
