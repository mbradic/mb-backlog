"use client";

import React, { useState } from "react";
import styles from "./FilterPanel.module.css";

interface FilterPanelProps {
  onApplyFilters: (filters: {
    code: string;
    title: string;
    state: string;
  }) => void;
  onClearFilters: () => void;
}

export default function FilterPanel({
  onApplyFilters,
  onClearFilters,
}: FilterPanelProps) {
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [state, setState] = useState("");

  const handleApply = () => {
    onApplyFilters({ code, title, state });
  };

  const handleClear = () => {
    setCode("");
    setTitle("");
    setState("");
    onClearFilters();
  };

  return (
    <div className={styles.filterPanel}>
      <div className={styles.filterHeader}>
        <h3>Filters</h3>
        <button className={styles.clearAllBtn} onClick={handleClear}>
          Clear All
        </button>
      </div>

      <div className={styles.filterItem}>
        <strong>Code:</strong>
        <input
          type="text"
          placeholder="Enter task code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      </div>

      <div className={styles.filterItem}>
        <strong>Title:</strong>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className={styles.filterItem}>
        <strong>State:</strong>
        <select value={state} onChange={(e) => setState(e.target.value)}>
          <option value="">-- Select State --</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>

      <div className={styles.buttonGroup}>
        <button className={styles.applyBtn} onClick={handleApply}>
          Apply Filters
        </button>
        <button className={styles.cancelBtn} onClick={handleClear}>
          Clear Filters
        </button>
      </div>
    </div>
  );
}
