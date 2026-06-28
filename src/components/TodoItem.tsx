interface TodoItemProps {
  todo: { id: string; text: string; completed: boolean };
  onToggle: (id: string) => void;
}

export default function TodoItem({ todo, onToggle }: TodoItemProps) {
  return (
    <li className="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Marcar "${todo.text}" como ${todo.completed ? "pendiente" : "completada"}`}
        />
        <span
          className={`todo-text${todo.completed ? " todo-text--completed" : ""}`}
        >
          {todo.text}
        </span>
      </label>
    </li>
  );
}
