'use client';

import { Task } from '@/lib/api';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Circle, Trash2, Pencil } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
}

export default function TaskList({
  tasks,
  onToggle,
  onEdit,
  onDelete,
  isLoading,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <Card>
        <CardContent className="pt-8">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">No tasks found</p>
            <p className="text-sm text-muted-foreground">
              Create a new task to get started
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence initial={false} mode='popLayout'>
        {tasks.map((task) => (
          <motion.div
            layout
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -200, transition: { duration: 0.2 } }}
            transition={{ type: 'spring', stiffness: 500, damping: 40 }}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => onToggle(task.id)}
                    disabled={isLoading}
                    className="mt-1 flex-shrink-0 text-primary hover:text-primary/80 transition-colors disabled:opacity-50"
                  >
                    <motion.div
                      whileTap={{ scale: 0.8 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      {task.status === 'COMPLETED' ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        <Circle className="w-6 h-6" />
                      )}
                    </motion.div>
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-3 flex-wrap">
                      <div className="flex-1">
                        <h3
                          className={`font-semibold text-foreground ${
                            task.status === 'COMPLETED'
                              ? 'line-through text-muted-foreground'
                              : ''
                          }`}
                        >
                          {task.title}
                        </h3>
                        {task.description && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {task.description}
                          </p>
                        )}
                      </div>
                      <Badge
                        variant={
                          task.status === 'COMPLETED'
                            ? 'secondary'
                            : task.status === 'IN_PROGRESS'
                            ? 'default'
                            : 'outline'
                        }
                      >
                        {task.status.replace(/_/g, ' ')}
                      </Badge>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onEdit(task)}
                        disabled={isLoading}
                        className="gap-2"
                      >
                        <Pencil className="w-4 h-4" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onDelete(task.id)}
                        disabled={isLoading}
                        className="gap-2 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
