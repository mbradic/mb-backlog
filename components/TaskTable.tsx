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
}

export default function TaskTable({
  tasks,
  sortColumn,
  sortDirection,
  onSort,
  onView,
  onEdit,
  onDelete,
}: TaskTableProps) {
  const getSortIndicator = (column: "code" | "title" | "state") => {
    if (sortColumn !== column) return " ↕";
    return sortDirection === "asc" ? " ↑" : " ↓";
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
