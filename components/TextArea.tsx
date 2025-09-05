"use client";

import React from "react";
import styles from "../app/page.module.css";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  rows?: number;
  className?: string;
};

export default function TextArea({ value, onChange, placeholder, ariaLabel, rows = 4, className }: Props) {
  return (
    <div className={`${styles.searchBox} ${className || ""}`.trim()} style={{ alignItems: "stretch" }}>
      <textarea
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        style={{ 
          resize: "vertical", 
          border: "none", 
          outline: "none", 
          width: "100%",
          fontFamily: "inherit",
        }}
      />
    </div>
  );
}
