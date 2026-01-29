"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "../src/components/ui/button";
import { Badge } from "../src/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../src/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../src/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../src/components/ui/dialog";
import { TaskForm } from "./task-form";
import type { Task, TaskStatus, TaskPriority, CreateTaskData } from "../src/lib/types";

interface TaskListProps {
  tasks: Task[];
  onUpdateTask: (id: string, data: Partial<Task>) => Promise<void>;
  onDeleteTask: (id: string) => Promise<void>;
  isLoading?: boolean;
}

const statusColors: Record<TaskStatus, string> = {
  pending: "bg-secondary text-muted-foreground border-border",
  "in-progress": "bg-foreground text-background border-foreground",
  done: "bg-muted text-foreground border-border",
};

const priorityColors: Record<TaskPriority, string> = {
  low: "bg-secondary text-muted-foreground border-border",
  medium: "bg-muted text-foreground border-border",
  high: "bg-foreground text-background border-foreground",
};

const statusLabels: Record<TaskStatus, string> = {
  pending: "Pending",
  "in-progress": "In Progress",
  done: "Done",
};

const priorityLabels: Record<TaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export function TaskList({ tasks, onUpdateTask, onDeleteTask, isLoading }: TaskListProps) {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleStatusChange = async (task: Task, newStatus: TaskStatus) => {
    setUpdatingId(task.id);
    try {
      await onUpdateTask(task.id, { status: newStatus });
    } finally {
      setUpdatingId(null);
    }
  };

  const handlePriorityChange = async (task: Task, newPriority: TaskPriority) => {
    setUpdatingId(task.id);
    try {
      await onUpdateTask(task.id, { priority: newPriority });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }
    setDeletingId(id);
    try {
      await onDeleteTask(id);
    } finally {
      setDeletingId(null);
    }
  };

  const handleEditSubmit = async (data: CreateTaskData) => {
    if (!editingTask) return;
    await onUpdateTask(editingTask.id, data);
    setEditingTask(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-muted-foreground text-sm">Loading tasks...</p>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="rounded-full bg-muted p-4 mb-4">
          <svg
            className="size-8 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-foreground">No tasks yet</h3>
        <p className="text-muted-foreground text-sm mt-1">
          Create your first task to get started
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[35%]">Title</TableHead>
              <TableHead className="w-[20%]">Status</TableHead>
              <TableHead className="w-[20%]">Priority</TableHead>
              <TableHead className="w-[25%] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id} className={deletingId === task.id ? "opacity-50" : ""}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">{task.title}</span>
                    {task.description && (
                      <span className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                        {task.description}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Select
                    value={task.status}
                    onValueChange={(v) => handleStatusChange(task, v as TaskStatus)}
                    disabled={updatingId === task.id || deletingId === task.id}
                  >
                    <SelectTrigger className="h-8 w-[130px] border-0 bg-transparent p-0 shadow-none focus:ring-0">
                      <Badge className={statusColors[task.status]}>
                        {statusLabels[task.status]}
                      </Badge>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <Select
                    value={task.priority}
                    onValueChange={(v) => handlePriorityChange(task, v as TaskPriority)}
                    disabled={updatingId === task.id || deletingId === task.id}
                  >
                    <SelectTrigger className="h-8 w-[100px] border-0 bg-transparent p-0 shadow-none focus:ring-0">
                      <Badge className={priorityColors[task.priority]}>
                        {priorityLabels[task.priority]}
                      </Badge>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingTask(task)}
                      disabled={deletingId === task.id}
                      className="h-8 w-8 p-0"
                    >
                      <Pencil className="size-4" />
                      <span className="sr-only">Edit task</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(task.id)}
                      disabled={deletingId === task.id}
                      className="h-8 w-8 p-0 hover:bg-muted"
                    >
                      {deletingId === task.id ? (
                        <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      ) : (
                        <Trash2 className="size-4" />
                      )}
                      <span className="sr-only">Delete task</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!editingTask} onOpenChange={(open) => !open && setEditingTask(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
            <DialogDescription>
              Make changes to your task below.
            </DialogDescription>
          </DialogHeader>
          {editingTask && (
            <TaskForm
              onSubmit={handleEditSubmit}
              initialData={editingTask}
              isEditing
              onCancel={() => setEditingTask(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
