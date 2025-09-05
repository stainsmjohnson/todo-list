export type TodoStatus = "in_progress" | "pending" | "completed";

export type TodoItem = {
  id: string;
  title: string;
  description: string;
  date: string; // ISO date
  status: TodoStatus;
};

