import type { CreateTaskData, Task, UpdateTaskData } from "../src/lib/types";
import { delay_time } from "../constants/time";
import { delay, generateId } from "../src/lib/utils";

let mockTasks: Task[] = [
  {
    id: "1",
    title: "Set up project structure",
    description: "Initialize the React project with all necessary dependencies",
    status: "done",
    priority: "high",
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: "2",
    title: "Design database schema",
    description: "Create the database tables for tasks and users",
    status: "in-progress",
    priority: "high",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "3",
    title: "Implement authentication",
    description: "Add user login and registration functionality",
    status: "pending",
    priority: "medium",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "4",
    title: "Write unit tests",
    description: "Add comprehensive test coverage for core features",
    status: "pending",
    priority: "low",
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    title: "API documentation",
    description: "Document all API endpoints using OpenAPI spec",
    status: "pending",
    priority: "medium",
    createdAt: new Date().toISOString(),
  },
];


const mockGetTasks = async  (): Promise<Task[]> => {
  await delay(delay_time);
  return [...mockTasks];
}

const mockCreateTask = async  (data: CreateTaskData): Promise<Task> => {
  await delay(delay_time);
  const newTask: Task = {
    id: generateId(),
    ...data,
    createdAt: new Date().toISOString(),
  };
  mockTasks = [newTask, ...mockTasks];
  return newTask;
}

const mockUpdateTask = async (id: string, data: UpdateTaskData): Promise<Task> => {
  await delay(delay_time);
  const index = mockTasks.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error("Task not found");
  }
  mockTasks[index] = { ...mockTasks[index], ...data };
  return mockTasks[index];
}

const mockDeleteTask = async (id: string): Promise<void> => {
  await delay(delay_time);
  const index = mockTasks.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error("Task not found");
  }
  mockTasks = mockTasks.filter((t) => t.id !== id);
}

export const tasksApi = {
  getTasks: mockGetTasks,
  createTask: mockCreateTask,
  updateTask: mockUpdateTask,
  deleteTask: mockDeleteTask,
};
