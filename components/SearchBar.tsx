"use client";

import React from "react";
import styles from "../app/page.module.css";
import Icon from "./Icon";

type Props = {
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
  ariaLabel?: string;
};

export default function SearchBar({ value, onChange, placeholder = "Search", ariaLabel = "Search" }: Props) {
  return (
    <div className={styles.searchBox}>
      <span className={styles.searchIcon} aria-hidden>
        <Icon name="search" width={12} height={12} />
      </span>
      <input
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}


