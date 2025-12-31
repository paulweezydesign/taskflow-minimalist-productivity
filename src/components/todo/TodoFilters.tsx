import React from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import { TodoFilter } from '@/types/todo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
export function TodoFilters() {
  const todos = useTodoStore((s) => s.todos);
  const filter = useTodoStore((s) => s.filter);
  const setFilter = useTodoStore((s) => s.setFilter);
  const clearCompleted = useTodoStore((s) => s.clearCompleted);
  const activeCount = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);
  const filters: { label: string; value: TodoFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-6 border-t border-border/50 text-sm text-muted-foreground">
      <span className="font-medium">{activeCount} {activeCount === 1 ? 'item' : 'items'} left</span>
      <div className="flex items-center gap-1 bg-secondary/50 p-1 rounded-xl">
        {filters.map((f) => (
          <Button
            key={f.value}
            variant="ghost"
            size="sm"
            onClick={() => setFilter(f.value)}
            className={cn(
              "rounded-lg px-4 h-8 transition-all",
              filter === f.value 
                ? "bg-background text-foreground shadow-sm" 
                : "hover:bg-background/50"
            )}
          >
            {f.label}
          </Button>
        ))}
      </div>
      <div className="min-w-[100px] flex justify-end">
        {hasCompleted && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCompleted}
            className="text-xs hover:text-destructive transition-colors"
          >
            Clear completed
          </Button>
        )}
      </div>
    </div>
  );
}