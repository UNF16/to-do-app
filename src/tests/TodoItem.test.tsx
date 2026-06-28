import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect } from "vitest";
import TodoItem from "../components/TodoItem";
 
describe("TodoItem", () => {
  it("muestra el texto del todo", () => {
    const todo = { id: "1", text: "Comprar leche", completed: false };
    render(<TodoItem todo={todo} onToggle={() => {}} />);
    expect(screen.getByText("Comprar leche")).toBeInTheDocument();
  });
 
  it("llama a onToggle al hacer clic en el checkbox", async () => {
    const handleToggle = vi.fn();
    const todo = { id: "1", text: "Comprar leche", completed: false };
    render(<TodoItem todo={todo} onToggle={handleToggle} />);
    const checkbox = screen.getByRole("checkbox");
    await userEvent.click(checkbox);
    expect(handleToggle).toHaveBeenCalledWith("1");
  });
});
