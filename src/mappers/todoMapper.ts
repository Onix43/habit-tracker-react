import type { Habit, Todo } from "../types/types";

export function mapTodoToHabit(todos: Todo[]): Habit[] {
  return todos.map((todo) => {
    return {
      id: String(todo.id),
      title: todo.title,
      description: "",
      frequency: "daily",
      completed: todo.completed,
    };
  });
}
