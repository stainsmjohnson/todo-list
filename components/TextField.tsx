"use client";

import React from "react";
import styles from "../app/page.module.css";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
};

export default function TextField({ value, onChange, placeholder, ariaLabel, className }: Props) {
  return (
    <div className={`${styles.searchBox} ${className || ""}`.trim()}>
      <input
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
