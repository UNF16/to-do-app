import { useEffect, useState } from "react";
import type { Todo } from "../types/todo";
import { getTodos, addTodo, toggleTodo } from "../services/todos";
import TodoItem from "./TodoItem";

interface TodoListProps {
  userId: string;
}

export default function TodoList({ userId }: TodoListProps) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [newText, setNewText] = useState("");

  const loadTodos = async () => {
    setLoading(true);
    const data = await getTodos(userId);
    setTodos(data);
    setLoading(false);
  };

  useEffect(() => {
    loadTodos();
  }, [userId]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    const todo = await addTodo(newText.trim(), userId);
    setTodos((prev) => [...prev, todo]);
    setNewText("");
  };

  const handleToggle = async (id: string) => {
    await toggleTodo(id);
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  if (loading) {
    return (
      <div className="skeleton-wrapper">
        <div className="skeleton" />
        <div className="skeleton" />
        <div className="skeleton" />
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleAdd} className="todo-add-form">
        <input
          type="text"
          className="input"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="¿Qué necesitás hacer?"
        />
        <button type="submit" className="btn btn-primary">
          Agregar
        </button>
      </form>

      {todos.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon">📋</span>
          <p className="empty-state-title">Sin tareas pendientes</p>
          <p className="empty-state-text">
            Agregá tu primera tarea para empezar
          </p>
        </div>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} />
          ))}
        </ul>
      )}
    </div>
  );
}
