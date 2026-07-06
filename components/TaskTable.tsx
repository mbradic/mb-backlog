"use client";

import React from "react";
import { Task } from "@/types/index";
import styles from "./TaskTable.module.css";

interface TaskTableProps {
  tasks: Task[];
  sortColumn: "code" | "title" | "state" | null;
  sortDirection: "asc" | "desc";
  onSort: (column: "code" | "title" | "state") => void;
  onSortDirectional?: (
    column: "code" | "title" | "state",
    direction: "asc" | "desc",
  ) => void;
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  filters: { code: string; title: string; state: string };
  onFilterChange: (filters: {
    code: string;
    title: string;
    state: string;
  }) => void;
  onClearFilters: () => void;
}

export default function TaskTable({
  tasks,
  sortColumn,
  sortDirection,
  onSort,
  onSortDirectional,
  onView,
  onEdit,
  onDelete,
  filters,
  onFilterChange,
  onClearFilters,
}: TaskTableProps) {
  const handleSortButton = (
    column: "code" | "title" | "state",
    direction: "asc" | "desc",
  ) => {
    if (onSortDirectional) {
      onSortDirectional(column, direction);
    } else {
      // Fallback: use the toggle API
      if (sortColumn === column && sortDirection === direction) {
        // Already sorted in this direction, no action
        return;
      }
      onSort(column);
    }
  };

  const getSortButtonClass = (
    column: "code" | "title" | "state",
    direction: "asc" | "desc",
  ) => {
    if (sortColumn === column && sortDirection === direction) {
      return `${styles.sortButton} ${styles.sortButtonActive}`;
    }
    return styles.sortButton;
  };

  const handleFilterInputChange = (
    column: "code" | "title" | "state",
    value: string,
  ) => {
    onFilterChange({
      ...filters,
      [column]: value,
    });
  };

  return (
    <table className={styles.taskTable}>
      <thead>
        <tr>
          <th>
            Code
            <span className={styles.sortButtonsContainer}>
              <button
                className={getSortButtonClass("code", "asc")}
                onClick={() => handleSortButton("code", "asc")}
                title="Sort ascending"
              >
                ↑
              </button>
              <button
                className={getSortButtonClass("code", "desc")}
                onClick={() => handleSortButton("code", "desc")}
                title="Sort descending"
              >
                ↓
              </button>
            </span>
          </th>
          <th>
            Title
            <span className={styles.sortButtonsContainer}>
              <button
                className={getSortButtonClass("title", "asc")}
                onClick={() => handleSortButton("title", "asc")}
                title="Sort ascending"
              >
                ↑
              </button>
              <button
                className={getSortButtonClass("title", "desc")}
                onClick={() => handleSortButton("title", "desc")}
                title="Sort descending"
              >
                ↓
              </button>
            </span>
          </th>
          <th>
            State
            <span className={styles.sortButtonsContainer}>
              <button
                className={getSortButtonClass("state", "asc")}
                onClick={() => handleSortButton("state", "asc")}
                title="Sort ascending"
              >
                ↑
              </button>
              <button
                className={getSortButtonClass("state", "desc")}
                onClick={() => handleSortButton("state", "desc")}
                title="Sort descending"
              >
                ↓
              </button>
            </span>
          </th>
          <th className={styles.actions}>Actions</th>
        </tr>
        <tr className={styles.filterRow}>
          <td>
            <input
              type="text"
              placeholder="Filter..."
              value={filters.code}
              onChange={(e) => handleFilterInputChange("code", e.target.value)}
              className={styles.filterInput}
            />
          </td>
          <td>
            <input
              type="text"
              placeholder="Filter..."
              value={filters.title}
              onChange={(e) => handleFilterInputChange("title", e.target.value)}
              className={styles.filterInput}
            />
          </td>
          <td>
            <input
              type="text"
              placeholder="Filter..."
              value={filters.state}
              onChange={(e) => handleFilterInputChange("state", e.target.value)}
              className={styles.filterInput}
            />
          </td>
          <td className={styles.actions}>
            <button className={styles.clearButton} onClick={onClearFilters}>
              Clear
            </button>
          </td>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task.code}>
            <td>{task.code}</td>
            <td>{task.title}</td>
            <td>{task.state}</td>
            <td className={styles.actions}>
              <button
                className={styles.actionButton}
                onClick={() => onView(task)}
              >
                View
              </button>
              <button
                className={styles.actionButton}
                onClick={() => onEdit(task)}
              >
                Edit
              </button>
              <button
                className={styles.actionButton}
                onClick={() => onDelete(task)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
