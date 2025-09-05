"use client";

import { useMemo, useState } from "react";
import styles from "./page.module.css";
import Section from "../components/Section";
import TodoRow from "../components/TodoRow";
import TopBar from "../components/TopBar";
import SearchBar from "../components/SearchBar";
import Fab from "../components/Fab";
import { TodoItem, TodoStatus } from "../lib/types";
import { useTodoStore, type TodoStore } from "../lib/store";

type TodoSection = {
  key: TodoStatus;
  title: string;
  count: number;
  data: TodoItem[];
  expanded: boolean;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const tasks = useTodoStore((s: TodoStore) => s.tasks);

  const filtered = useMemo<TodoItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter((t: TodoItem) =>
      [t.title, t.description].some((v) => v.toLowerCase().includes(q))
    );
  }, [query, tasks]);

  const groups: TodoSection[] = useMemo(() => {
    const in_progress = filtered.filter((t: TodoItem) => t.status === "in_progress");
    const pending = filtered.filter((t: TodoItem) => t.status === "pending");
    const completed = filtered.filter((t: TodoItem) => t.status === "completed");


    return [
      {
        key: "in_progress",
        title: "In Progress",
        count: in_progress.length,
        data: in_progress,
        expanded: in_progress.length !== 0
      },
      {
        key: "pending",
        title: "Pending",
        count: pending.length,
        data: pending,
        expanded: in_progress.length === 0 && pending.length !== 0
      },
      {
        key: "completed",
        title: "Completed",
        count: completed.length,
        data: completed,
        expanded: in_progress.length === 0 && pending.length === 0 && completed.length !== 0
      },
    ]
  }, [filtered]);


  return (
    <div className={styles.wrapper}>
      <TopBar title="TO-DO APP" />

      <main className={styles.content}>
        <div className={styles.searchContainer}>
          <SearchBar value={query} onChange={setQuery} placeholder="Search To-Do" ariaLabel="Search To-Do" />
        </div>

        <div className={styles.scrollArea}>
          {filtered.length === 0 ? (
            <div className={styles.emptyState}>
              {query ? (
                <>
                  <div className={styles.emptyIcon}>🔍</div>
                  <h3 className={styles.emptyTitle}>No tasks found</h3>
                  <p className={styles.emptyDescription}>
                    No tasks match your search for "{query}"
                  </p>
                  <button 
                    className={styles.clearButton}
                    onClick={() => setQuery("")}
                  >
                    Clear search
                  </button>
                </>
              ) : (
                <>
                  <div className={styles.emptyIcon}>📝</div>
                  <h3 className={styles.emptyTitle}>No tasks yet</h3>
                  <p className={styles.emptyDescription}>
                    Get started by creating your first task
                  </p>
                </>
              )}
            </div>
          ) : (
            groups.map((g) => (
              <Section
                key={g.key}
                title={g.title}
                count={g.count}
                expanded={g.expanded}
              >
                {g.data.map((t) => (
                  <TodoRow key={t.id} item={t} statusLabel={g.title} statusColor={g.key === "in_progress" ? "#f6a623" : g.key === "pending" ? "#999" : "#2ecc71"} />
                ))}
              </Section>
            ))
          )}
        </div>
      </main>

      <Fab href="/tasks/add" ariaLabel="Add new to-do">+</Fab>
    </div>
  );
}

