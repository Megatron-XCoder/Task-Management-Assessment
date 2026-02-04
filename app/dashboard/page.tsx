'use client';

import { useState, useEffect, useCallback } from 'react';
import { Task, tasks as tasksAPI } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import TaskFilters from '@/components/task-filters';
import TaskList from '@/components/task-list';
import TaskFormModal from '@/components/task-form-modal';
import TaskPagination from '@/components/task-pagination';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await tasksAPI.getAll(pagination.page, pagination.limit, status, search);
      setTasks(result.data);
      setPagination(result.pagination);
    } catch (error: any) {
      toast.error(error.message || 'Failed to fetch tasks');
    } finally {
      setIsLoading(false);
    }
  }, [pagination.page, pagination.limit, status, search]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = () => {
    setSelectedTask(null);
    setFormOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setFormOpen(true);
  };

  const handleSubmitTask = async (
    title: string,
    description?: string,
    newStatus?: string
  ) => {
    try {
      if (selectedTask) {
        // Update existing task
        const updates: any = { title, description };
        if (newStatus && newStatus !== selectedTask.status) {
          updates.status = newStatus;
        }
        await tasksAPI.update(selectedTask.id, updates);
        toast.success('Task updated successfully');
      } else {
        // Create new task
        await tasksAPI.create(title, description);
        toast.success('Task created successfully');
      }
      setFormOpen(false);
      setSelectedTask(null);
      // Reset to first page when creating new task
      if (!selectedTask) {
        setPagination((prev) => ({ ...prev, page: 1 }));
      }
      await fetchTasks();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save task');
    }
  };

  const handleToggleTask = async (id: string) => {
    try {
      await tasksAPI.toggle(id);
      toast.success('Task status updated');
      await fetchTasks();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await tasksAPI.delete(id);
      toast.success('Task deleted successfully');
      await fetchTasks();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete task');
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setStatus(undefined);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">My Tasks</h2>
          <p className="text-muted-foreground mt-1">
            {pagination.total} {pagination.total === 1 ? 'task' : 'tasks'} total
          </p>
        </div>
        <Button onClick={handleCreateTask} className="gap-2">
          <Plus className="w-4 h-4" />
          New Task
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filter & Search</CardTitle>
        </CardHeader>
        <div className="px-6 pb-6">
          <TaskFilters
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            onReset={handleResetFilters}
          />
        </div>
      </Card>

      <TaskList
        tasks={tasks}
        onToggle={handleToggleTask}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
        isLoading={isLoading}
      />

      <TaskPagination
        currentPage={pagination.page}
        totalPages={pagination.pages}
        onPageChange={handlePageChange}
        isLoading={isLoading}
      />

      <TaskFormModal
        open={formOpen}
        task={selectedTask}
        onClose={() => {
          setFormOpen(false);
          setSelectedTask(null);
        }}
        onSubmit={handleSubmitTask}
        isLoading={isLoading}
      />
    </div>
  );
}
