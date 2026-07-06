"use client";

import React from "react";
import { Task } from "@/types/index";
import styles from "./DeleteConfirmation.module.css";

interface DeleteConfirmationProps {
  task: Task;
  onConfirm: (task: Task) => void;
  onCancel: () => void;
}

export default function DeleteConfirmation({
  task,
  onConfirm,
  onCancel,
}: DeleteConfirmationProps) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3>Delete Task</h3>
        <p>Are you sure you want to delete this task?</p>

        <div className={styles.taskInfo}>
          <div>
            <strong>Code:</strong> {task.code}
          </div>
          <div>
            <strong>Title:</strong> {task.title}
          </div>
          <div>
            <strong>State:</strong> {task.state}
          </div>
        </div>

        <p className={styles.warning}>This action cannot be undone.</p>

        <div className={styles.buttonGroup}>
          <button className={styles.confirmBtn} onClick={() => onConfirm(task)}>
            Confirm Delete
          </button>
          <button className={styles.cancelBtn} onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
