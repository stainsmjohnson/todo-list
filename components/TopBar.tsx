"use client";

import React from "react";
import { useRouter } from "next/navigation";
import styles from "../app/page.module.css";

export default function TopBar({ title, showBack = false }: { title: string; showBack?: boolean }) {
  const router = useRouter();
  return (
    <header className={styles.header}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {showBack && (
          <button
            type="button"
            aria-label="Back"
            onClick={() => router.back()}
            style={{ background: "transparent", border: 0, color: "#fff", fontSize: 20 }}
          >
            ←
          </button>
        )}
        <div className={styles.headerTitle}>{title}</div>
      </div>
    </header>
  );
}


