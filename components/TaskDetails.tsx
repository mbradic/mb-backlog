"use client";

import React from "react";
import { Task } from "@/types/index";
import styles from "./TaskDetails.module.css";

interface TaskDetailsProps {
  task: Task;
  onBack: () => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export default function TaskDetails({
  task,
  onBack,
  onEdit,
  onDelete,
}: TaskDetailsProps) {
  return (
    <div className={styles.detailsContainer}>
      <div className={styles.detailsHeader}>
        <h2>Task Details</h2>
        <button className={styles.backBtn} onClick={onBack}>
          Back to List
        </button>
      </div>

      <div className={styles.detailsContent}>
        <div className={styles.detailItem}>
          <strong>Code:</strong>
          <span>{task.code}</span>
        </div>

        <div className={styles.detailItem}>
          <strong>Title:</strong>
          <span>{task.title}</span>
        </div>

        <div className={styles.detailItem}>
          <strong>State:</strong>
          <span>{task.state}</span>
        </div>

        <div className={styles.detailItem}>
          <strong>Description:</strong>
          <span>{task.description || "No description"}</span>
        </div>
      </div>

      <div className={styles.buttonGroup}>
        <button className={styles.editBtn} onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className={styles.deleteBtn} onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </div>
  );
}
