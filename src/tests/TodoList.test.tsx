import { vi, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
 
vi.mock("../services/todos", () => ({
  getTodos: vi.fn().mockResolvedValue([
    { id: "1", text: "Tarea mockeada", completed: false },
  ]),
}));
 
import TodoList from "../components/TodoList";
 
describe("TodoList", () => {
  it("muestra los todos cargados", async () => {
    render(<TodoList userId="user1" />);
    expect(await screen.findByText("Tarea mockeada")).toBeInTheDocument();
  });
});
