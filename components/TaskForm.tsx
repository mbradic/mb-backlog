"use client";

import React, { useState } from "react";
import { Task } from "@/types/index";
import styles from "./TaskForm.module.css";

interface TaskFormProps {
  task?: Task;
  onSubmit: (task: Task) => void;
  onCancel: () => void;
  isEdit?: boolean;
}

export default function TaskForm({
  task,
  onSubmit,
  onCancel,
  isEdit,
}: TaskFormProps) {
  const [code, setCode] = useState(task?.code || "");
  const [title, setTitle] = useState(task?.title || "");
  const [state, setState] = useState(isEdit ? task?.state || "" : "To Do");
  const [description, setDescription] = useState(task?.description || "");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!code.trim()) {
      setError("Code is required");
      return;
    }
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    if (!state) {
      setError("State is required");
      return;
    }

    onSubmit({
      code: code.trim(),
      title: title.trim(),
      state: state as "To Do" | "In Progress" | "Done",
      description: description.trim() || undefined,
    });
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h2>{isEdit ? "Edit Task" : "Create New Task"}</h2>
        <button className={styles.cancelBtn} onClick={onCancel}>
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.formGroup}>
          <label>
            <strong>Code (Required):</strong>
          </label>
          <input
            type="text"
            placeholder="Enter task code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={isEdit}
          />
        </div>

        <div className={styles.formGroup}>
          <label>
            <strong>Title (Required):</strong>
          </label>
          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label>
            <strong>State (Required):</strong>
          </label>
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            disabled={!isEdit}
          >
            {isEdit && <option value="">-- Select State --</option>}
            <option value="To Do">To Do</option>
            {isEdit && <option value="In Progress">In Progress</option>}
            {isEdit && <option value="Done">Done</option>}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label>
            <strong>Description (Optional):</strong>
          </label>
          <textarea
            placeholder="Enter task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className={styles.buttonGroup}>
          <button type="submit" className={styles.submitBtn}>
            {isEdit ? "Update Task" : "Save Task"}
          </button>
          <button
            type="button"
            className={styles.cancelBtnSecondary}
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
