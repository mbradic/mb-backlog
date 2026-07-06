export interface Task {
  code: string;
  title: string;
  state: "To Do" | "In Progress" | "Done";
  description?: string;
}

export interface FilterState {
  code: string;
  title: string;
  state: string;
}

export interface SortConfig {
  column: "code" | "title" | "state" | null;
  direction: "asc" | "desc";
}
