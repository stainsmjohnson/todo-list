"use client";

import React, { useEffect, useState } from "react";
import styles from "../app/page.module.css";
import { TodoItem, TodoStatus } from "../lib/types";
import TopBar from "./TopBar";
import TextField from "./TextField";
import TextArea from "./TextArea";
import Button from "./Button";
import { useTodoStore } from "@/lib/store";

type Props = {
  mode: "add" | "edit";
  initial?: Partial<TodoItem>;
  onCancel?: () => void;
  onSubmit?: (task: { title: string; description: string; status?: TodoStatus }) => void;
};

export default function TaskForm({ mode, initial = {}, onCancel, onSubmit }: Props) {
  const createTask = useTodoStore((s) => s.create);
  const updateTask = useTodoStore((s) => s.update);

  const [title, setTitle] = useState(initial.title ?? "");
  const [description, setDescription] = useState(initial.description ?? "");
  const [status, setStatus] = useState<TodoStatus>(
    (initial.status as TodoStatus) ?? "pending"
  );
  const [statusOpen, setStatusOpen] = useState(false);


  function submitHandler(e: React.FormEvent) {
    e.preventDefault();
    if (mode === "add") {
      createTask({ title, description, status });
    } else if (initial?.id) {
      updateTask(initial.id, { title, description, status });
    }
    onSubmit?.({ title, description, status });
  }

  const handleStatusUpdate = (status: TodoStatus) => {
    setStatus(status);
    setStatusOpen(false);
  }

  return (
    <form onSubmit={submitHandler} className={styles.wrapper}>
      <TopBar title={mode === "add" ? "Add Task" : "Edit Task"} showBack />

      <div className={styles.content} style={{ padding: 24 }}>
        <TextField
          value={title}
          onChange={setTitle}
          placeholder="Enter the title"
          ariaLabel="Task title"
          className={styles.titleField}
        />

        <TextArea
          value={description}
          onChange={setDescription}
          placeholder="Enter the description"
          ariaLabel="Task description"
        />

        {mode === "edit" && (
          <div style={{ marginTop: 16 }}>
            <div className={styles.searchBox}>
              <span
                className={styles.statusDot}
                style={{ backgroundColor: status === "completed" ? "#2ecc71" : status === "in_progress" ? "#f6a623" : "#c4c4c4" }}
              />
              <button
                type="button"
                className={styles.sectionHeader}
                onClick={() => setStatusOpen((s) => !s)}
                style={{ background: "transparent", border: 0, padding: 0, boxShadow: "none" }}
              >
                <span style={{ fontWeight: 400, color: '#231F20', fontSize: '12px' }}>{labelFor(status)}</span>
              </button>
            </div>

            <div>
              {statusOpen && (
                <div className={styles.dropdown}>
                  <div className={styles.sectionBody}>
                    <StatusOption current={status} value="pending" onChange={handleStatusUpdate} />
                    <StatusOption current={status} value="in_progress" onChange={handleStatusUpdate} />
                    <StatusOption current={status} value="completed" onChange={handleStatusUpdate} />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div style={{ display: "flex", gap: 16, marginTop: 24, alignItems: "center", justifyContent: 'space-between' }}>
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="primary" type="submit">
            {mode === "add" ? "ADD" : "Update"}
          </Button>
        </div>
      </div>
    </form>
  );
}

function StatusOption({
  current,
  value,
  onChange,
}: {
  current: TodoStatus;
  value: TodoStatus;
  onChange: (v: TodoStatus) => void;
}) {

  const dotColorMap = {
    completed: "#2ecc71",
    in_progress: "#f6a623",
    pending: "#c4c4c4"
  }

  return (
    <button
      type="button"
      onClick={() => onChange(value)}
      className={`${styles.dropdownRow} ${ current === value ?  styles.dropdownRowActive : ""}`}
      style={{
        border: 0,
        width: "100%",
        textAlign: "left",
        padding: 12,
        gridTemplateColumns: "20px 1fr",
        color:  '#231F20',
        fontSize: '12px',
        fontWeight: 400
      }}
    >
      <span
        className={styles.statusDot}
        style={{ backgroundColor: dotColorMap[value] }}
      />
      <span>{labelFor(value)}</span>
    </button>
  );
}

function labelFor(status: TodoStatus) {
  if (status === "in_progress") return "In Progress";
  if (status === "completed") return "Completed";
  return "Pending";
}

