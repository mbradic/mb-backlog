import { Task } from "@/types/index";
import { supabase } from "@/lib/supabase";

function client() {
  if (!supabase) throw new Error("Supabase is not configured.");
  return supabase;
}

export async function loadTasks(userId: string): Promise<Task[]> {
  const tasks: Task[] = [];
  const pageSize = 1000;
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await client()
      .from("tasks")
      .select("code, title, state, description")
      .eq("user_id", userId)
      .order("code")
      .range(offset, offset + pageSize - 1);
    if (error) throw error;
    tasks.push(...data.map((task) => ({
      ...task,
      description: task.description ?? undefined,
    })) as Task[]);
    if (data.length < pageSize) return tasks;
  }
}

export async function addTask(userId: string, task: Task): Promise<void> {
  const { error } = await client().from("tasks").insert({
    ...task,
    user_id: userId,
    description: task.description ?? null,
  });
  if (error) throw error;
}

export async function updateTask(userId: string, code: string, task: Task): Promise<void> {
  const { data, error } = await client()
    .from("tasks")
    .update({ ...task, description: task.description ?? null })
    .eq("user_id", userId)
    .eq("code", code)
    .select("code")
    .single();
  if (error) throw error;
  if (!data) throw new Error("Task not found.");
}

export async function deleteTask(userId: string, code: string): Promise<void> {
  const { data, error } = await client()
    .from("tasks")
    .delete()
    .eq("user_id", userId)
    .eq("code", code)
    .select("code")
    .single();
  if (error) throw error;
  if (!data) throw new Error("Task not found.");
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
