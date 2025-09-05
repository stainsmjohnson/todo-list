"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { TodoItem, TodoStatus } from "./types";

type State = {
  tasks: TodoItem[];
};

type Actions = {
  getById: (id: string) => TodoItem | undefined;
  create: (input: { title: string; description: string; status?: TodoStatus }) => TodoItem;
  update: (id: string, changes: Partial<Omit<TodoItem, "id">>) => void;
  remove: (id: string) => void;
  getAll: () => TodoItem[];
};

export type TodoStore = State & Actions;

const initialData: TodoItem[] = [
  {
    id: "1",
    title: "Lorem Ipsum",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    date: "2024-07-31",
    status: "in_progress",
  },
];

export const useTodoStore = create<TodoStore>()(
  persist(
    (set, get): TodoStore => ({
      tasks: initialData,

      getById: (id) => get().tasks.find((t) => t.id === id),

      getAll: () => get().tasks,

      create: ({ title, description, status = "pending" }) => {
        const newTask: TodoItem = {
          id: Math.random().toString(36).slice(2, 10),
          title,
          description,
          status,
          date: new Date().toISOString().slice(0, 10),
        };
        set((s) => ({ tasks: [newTask, ...s.tasks] }));
        return newTask;
      },

      update: (id, changes) => {
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...changes } : t)),
        }));
      },

      remove: (id) => {
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) }));
      },
    }),
    {
      name: "todo-storage",
      partialize: (state) => ({ tasks: state.tasks }),
    }
  )
);


