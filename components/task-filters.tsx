'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface TaskFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: string | undefined;
  onStatusChange: (value: string | undefined) => void;
  onReset: () => void;
}

const filters = [
  { label: 'All', value: undefined },
  { label: 'To Do', value: 'TODO' },
  { label: 'In Progress', value: 'IN_PROGRESS' },
  { label: 'Completed', value: 'COMPLETED' },
];

export default function TaskFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  onReset,
}: TaskFiltersProps) {
  return (
    <div className="space-y-6 mb-8">
      <div className="flex gap-4 flex-col md:flex-row items-center justify-between">
        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 h-10 bg-secondary/30 border-transparent focus:bg-background focus:border-primary transition-all rounded-full"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex p-1 bg-secondary/30 rounded-full w-full md:w-auto overflow-x-auto">
          {filters.map((filter) => {
             const isActive = status === filter.value;
             return (
              <button
                key={filter.label}
                onClick={() => onStatusChange(filter.value)}
                className={clsx(
                  "relative px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap",
                  isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-primary rounded-full shadow-sm"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
             )
          })}
        </div>

        {/* Reset Button */}
        {(search || status) && (
          <Button variant="ghost" size="sm" onClick={onReset} className="text-muted-foreground hover:text-destructive gap-2">
            <X className="w-4 h-4" />
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}
