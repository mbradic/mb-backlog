"use client";

import React, { useState, useEffect } from "react";
import { Task } from "@/types/index";
import {
  loadTasks,
  saveTasks,
  addTask,
  updateTask,
  deleteTask,
  filterTasks,
  sortTasks,
  getStorageSize,
} from "@/lib/taskStorage";
import TaskTable from "@/components/TaskTable";
import TaskForm from "@/components/TaskForm";
import TaskDetails from "@/components/TaskDetails";
import DeleteConfirmation from "@/components/DeleteConfirmation";
import styles from "./page.module.css";

type View = "list" | "create" | "edit" | "details";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [currentView, setCurrentView] = useState<View>("list");
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [sortColumn, setSortColumn] = useState<
    "code" | "title" | "state" | null
  >(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [filters, setFilters] = useState({ code: "", title: "", state: "" });
  const [storageSize, setStorageSize] = useState("0 KB");
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  // Load tasks on mount
  useEffect(() => {
    const loadedTasks = loadTasks();
    setTasks(loadedTasks);
    setFilteredTasks(loadedTasks);
    setStorageSize(getStorageSize());
  }, []);

  // Apply filters and sorting whenever tasks, filters, or sort config changes
  useEffect(() => {
    let result = filterTasks(tasks, filters);
    result = sortTasks(result, sortColumn, sortDirection);
    setFilteredTasks(result);
  }, [tasks, filters, sortColumn, sortDirection]);

  const handleSort = (column: "code" | "title" | "state") => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  };

  const handleSortDirectional = (
    column: "code" | "title" | "state",
    direction: "asc" | "desc",
  ) => {
    setSortColumn(column);
    setSortDirection(direction);
  };

  const handleApplyFilters = (newFilters: {
    code: string;
    title: string;
    state: string;
  }) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({ code: "", title: "", state: "" });
  };

  const handleCreateTask = (task: Task) => {
    if (addTask(task)) {
      const updatedTasks = loadTasks();
      setTasks(updatedTasks);
      setCurrentView("list");
      setStorageSize(getStorageSize());
    } else {
      alert("Task with this code already exists!");
    }
  };

  const handleEditTask = (task: Task) => {
    const oldTask = currentTask;
    if (updateTask(oldTask!.code, task)) {
      const updatedTasks = loadTasks();
      setTasks(updatedTasks);
      setCurrentView("list");
      setCurrentTask(null);
      setStorageSize(getStorageSize());
    } else {
      alert("Failed to update task. Code may already exist.");
    }
  };

  const handleDeleteTask = (task: Task) => {
    if (deleteTask(task.code)) {
      const updatedTasks = loadTasks();
      setTasks(updatedTasks);
      setCurrentView("list");
      setCurrentTask(null);
      setTaskToDelete(null);
      setStorageSize(getStorageSize());
    } else {
      alert("Failed to delete task");
    }
  };

  const handleViewTask = (task: Task) => {
    setCurrentTask(task);
    setCurrentView("details");
  };

  const handleEditClick = (task: Task) => {
    setCurrentTask(task);
    setCurrentView("edit");
  };

  const handleDeleteClick = (task: Task) => {
    setTaskToDelete(task);
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setCurrentTask(null);
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.logo}>mb-backlog</div>
        <div className={styles.nav}>
          <div className={styles.navItem}>Tasks</div>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.main}>
        {/* List View */}
        {currentView === "list" && (
          <>
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionTitle}>My Tasks</div>
                <button
                  className={styles.sectionAction}
                  onClick={() => setCurrentView("create")}
                >
                  Create New Task
                </button>
              </div>

              {tasks.length === 0 ? (
                <div className={styles.emptyState}>
                  <p>No tasks yet</p>
                  <p>Click "Create New Task" to get started</p>
                </div>
              ) : (
                <TaskTable
                  tasks={filteredTasks}
                  sortColumn={sortColumn}
                  sortDirection={sortDirection}
                  onSort={handleSort}
                  onSortDirectional={handleSortDirectional}
                  onView={handleViewTask}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                  filters={filters}
                  onFilterChange={handleApplyFilters}
                  onClearFilters={handleClearFilters}
                />
              )}
            </div>
          </>
        )}

        {/* Create Task View */}
        {currentView === "create" && (
          <TaskForm
            onSubmit={handleCreateTask}
            onCancel={handleBackToList}
            isEdit={false}
          />
        )}

        {/* Edit Task View */}
        {currentView === "edit" && currentTask && (
          <TaskForm
            task={currentTask}
            onSubmit={handleEditTask}
            onCancel={handleBackToList}
            isEdit={true}
          />
        )}

        {/* Task Details View */}
        {currentView === "details" && currentTask && (
          <TaskDetails
            task={currentTask}
            onBack={handleBackToList}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      {taskToDelete && (
        <DeleteConfirmation
          task={taskToDelete}
          onConfirm={handleDeleteTask}
          onCancel={() => setTaskToDelete(null)}
        />
      )}

      {/* Footer */}
      <div className={styles.footer}>
        Tasks: {tasks.length} | DB Size: {storageSize}
      </div>
    </div>
  );
}
