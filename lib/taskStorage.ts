import { Task } from "@/types/index";

const STORAGE_KEY = "mb-backlog-tasks";

// Initialize with sample data for demonstration
const INITIAL_TASKS: Task[] = [
  {
    code: "TASK-001",
    title: "Implement user authentication",
    state: "In Progress",
    description:
      "Implement OAuth2 authentication with social login providers including Google, GitHub, and Microsoft accounts.",
  },
  {
    code: "TASK-002",
    title: "Create dashboard",
    state: "To Do",
  },
  {
    code: "TASK-003",
    title: "Test API endpoints",
    state: "Done",
  },
];

export function loadTasks(): Task[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : INITIAL_TASKS;
  } catch (error) {
    console.error("Failed to load tasks:", error);
    return INITIAL_TASKS;
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Failed to save tasks:", error);
  }
}

export function addTask(task: Task): boolean {
  const tasks = loadTasks();

  // Check for duplicate code
  if (tasks.some((t) => t.code === task.code)) {
    return false;
  }

  tasks.push({ ...task, state: "To Do" });
  saveTasks(tasks);
  return true;
}

export function updateTask(code: string, updates: Partial<Task>): boolean {
  const tasks = loadTasks();
  const index = tasks.findIndex((t) => t.code === code);

  if (index === -1) {
    return false;
  }

  // Check for duplicate code if code is being changed
  if (updates.code && updates.code !== code) {
    if (tasks.some((t, i) => i !== index && t.code === updates.code)) {
      return false;
    }
  }

  tasks[index] = { ...tasks[index], ...updates };
  saveTasks(tasks);
  return true;
}

export function deleteTask(code: string): boolean {
  const tasks = loadTasks();
  const index = tasks.findIndex((t) => t.code === code);

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);
  saveTasks(tasks);
  return true;
}

export function getTaskByCode(code: string): Task | undefined {
  const tasks = loadTasks();
  return tasks.find((t) => t.code === code);
}

export function filterTasks(
  tasks: Task[],
  filters: { code?: string; title?: string; state?: string },
): Task[] {
  return tasks.filter((task) => {
    if (
      filters.code &&
      !task.code.toLowerCase().includes(filters.code.toLowerCase())
    ) {
      return false;
    }
    if (
      filters.title &&
      !task.title.toLowerCase().includes(filters.title.toLowerCase())
    ) {
      return false;
    }
    if (filters.state && task.state !== filters.state) {
      return false;
    }
    return true;
  });
}

export function sortTasks(
  tasks: Task[],
  sortColumn: "code" | "title" | "state" | null,
  direction: "asc" | "desc",
): Task[] {
  if (!sortColumn) {
    return tasks;
  }

  const sorted = [...tasks].sort((a, b) => {
    const aValue = a[sortColumn] || "";
    const bValue = b[sortColumn] || "";

    if (aValue < bValue) {
      return direction === "asc" ? -1 : 1;
    }
    if (aValue > bValue) {
      return direction === "asc" ? 1 : -1;
    }
    return 0;
  });

  return sorted;
}

export function getStorageSize(): string {
  if (typeof window === "undefined") {
    return "0 KB";
  }

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return "0 KB";
    }
    const bytes = new Blob([data]).size;
    const kb = (bytes / 1024).toFixed(1);
    return `${kb} KB`;
  } catch (error) {
    return "0 KB";
  }
}
