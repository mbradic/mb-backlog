"use client";

import React, { useState, useEffect } from "react";
import type { Session } from "@supabase/supabase-js";
import { Task } from "@/types/index";
import {
  loadTasks,
  addTask,
  updateTask,
  deleteTask,
  filterTasks,
  sortTasks,
} from "@/lib/taskStorage";
import { supabase } from "@/lib/supabase";
import Authentication from "@/components/Authentication";
import TaskTable from "@/components/TaskTable";
import TaskForm from "@/components/TaskForm";
import TaskDetails from "@/components/TaskDetails";
import DeleteConfirmation from "@/components/DeleteConfirmation";
import styles from "./page.module.css";

type View = "list" | "create" | "edit" | "details";

export default function Home() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (!supabase) return <p>Authentication is not configured. See the setup instructions.</p>;
  if (loading) return <p>Loading...</p>;
  if (!session) return <Authentication />;
  return <Tasks key={session.user.id} userId={session.user.id} email={session.user.email} />;
}

function Tasks({ userId, email }: { userId: string; email?: string }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [currentView, setCurrentView] = useState<View>("list");
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [sortColumn, setSortColumn] = useState<
    "code" | "title" | "state" | null
  >(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [filters, setFilters] = useState({ code: "", title: "", state: "" });
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [error, setError] = useState("");
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    loadTasks(userId)
      .then((loadedTasks) => { if (active) setTasks(loadedTasks); })
      .catch(() => { if (active) setError("Could not load tasks. Please reload the page."); })
      .finally(() => { if (active) setLoadingTasks(false); });
    return () => { active = false; };
  }, [userId]);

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

  const handleCreateTask = async (task: Task) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await addTask(userId, task);
      setTasks((previous) => [...previous, task]);
      setCurrentView("list");
    } catch {
      setError("Could not create task. The code may already exist; please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleEditTask = async (task: Task) => {
    if (busy || !currentTask) return;
    setBusy(true);
    setError("");
    try {
      await updateTask(userId, currentTask.code, task);
      setTasks((previous) => previous.map((item) => item.code === currentTask.code ? task : item));
      setCurrentView("list");
      setCurrentTask(null);
    } catch {
      setError("Could not update task. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteTask = async (task: Task) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await deleteTask(userId, task.code);
      setTasks((previous) => previous.filter((item) => item.code !== task.code));
      setCurrentView("list");
      setCurrentTask(null);
      setTaskToDelete(null);
    } catch {
      setTaskToDelete(null);
      setError("Could not delete task. Please try again.");
    } finally {
      setBusy(false);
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
          <div className={styles.navItem}>{email}</div>
          <button onClick={async () => {
            const { error } = await supabase!.auth.signOut();
            if (error) setError("Could not sign out. Please try again.");
          }}>Sign out</button>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.main}>
        {error && <p role="alert">{error}</p>}
        {loadingTasks && <p>Loading tasks...</p>}
        {/* List View */}
        {!loadingTasks && currentView === "list" && (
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
        Tasks: {tasks.length}
      </div>
    </div>
  );
}
