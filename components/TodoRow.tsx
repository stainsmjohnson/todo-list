"use client";

import React from "react";
import { TodoItem } from "./types";
import { useTodoStore, type TodoStore } from "../lib/store";
import styles from "../app/page.module.css";
import IconButton from "./IconButton";
import Icon from "./Icon";

export default function TodoRow({
  item,
  statusLabel,
  statusColor,
}: {
  item: TodoItem;
  statusLabel: string;
  statusColor: string;
}) {
  const remove = useTodoStore((s: TodoStore) => s.remove);
  const date = new Date(item.date);
  const dateLabel = date.toLocaleDateString(undefined, {
    weekday: "short",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className={styles.todoRow}>
      <div className={styles.avatar}>{item.title.charAt(0)}</div>
      <div className={styles.todoMain}>
        <div className={styles.todoHeader}>
          <h3 className={styles.todoTitle}>{item.title}</h3>
          <div className={styles.status}>
            <span className={styles.statusDot} style={{ backgroundColor: statusColor }} />
            {statusLabel}
          </div>
        </div>
        <p className={styles.todoDescription}>{item.description}</p>

        <div className={styles.todoFooter}>
          <div className={styles.todoDate}>{dateLabel}</div>
          <div className={styles.rowActions}>
            <IconButton href={`/tasks/${item.id}/edit`} ariaLabel="Edit task">
              <Icon name="edit" width={14} height={17} />
            </IconButton>
            <IconButton
              ariaLabel="Delete task"
              onClick={() => {
                if (window.confirm("Delete this task?")) {
                  remove(item.id);
                }
              }}
            >
              <Icon name="delete" width={16} height={18} />
            </IconButton>
          </div>
        </div>
      </div>
    </div>
  );
}

