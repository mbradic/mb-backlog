"use client";

import React from "react";
import { Task } from "@/types/index";
import styles from "./TaskTable.module.css";

interface TaskTableProps {
  tasks: Task[];
  sortColumn: "code" | "title" | "state" | null;
  sortDirection: "asc" | "desc";
  onSort: (column: "code" | "title" | "state") => void;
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
  onView,
  onEdit,
  onDelete,
  filters,
  onFilterChange,
  onClearFilters,
}: TaskTableProps) {
  const getSortIndicator = (column: "code" | "title" | "state") => {
    if (sortColumn !== column) return " ↕";
    return sortDirection === "asc" ? " ↑" : " ↓";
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
          <th onClick={() => onSort("code")} style={{ cursor: "pointer" }}>
            Code{getSortIndicator("code")}
          </th>
          <th onClick={() => onSort("title")} style={{ cursor: "pointer" }}>
            Title{getSortIndicator("title")}
          </th>
          <th onClick={() => onSort("state")} style={{ cursor: "pointer" }}>
            State{getSortIndicator("state")}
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
