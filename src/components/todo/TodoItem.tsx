import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, CheckCircle2, Circle } from 'lucide-react';
import { Todo } from '@/types/todo';
import { useTodoStore } from '@/store/useTodoStore';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
interface TodoItemProps {
  todo: Todo;
}
export function TodoItem({ todo }: TodoItemProps) {
  const toggleTodo = useTodoStore((s) => s.toggleTodo);
  const removeTodo = useTodoStore((s) => s.removeTodo);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="group flex items-center gap-4 py-4 border-b border-border/50 last:border-0"
    >
      <button
        onClick={() => toggleTodo(todo.id)}
        className="flex-shrink-0 transition-transform active:scale-90"
        aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {todo.completed ? (
          <CheckCircle2 className="w-6 h-6 text-primary transition-colors" />
        ) : (
          <Circle className="w-6 h-6 text-muted-foreground/40 hover:text-muted-foreground transition-colors" />
        )}
      </button>
      <span
        className={cn(
          "flex-1 text-lg transition-all duration-300 ease-in-out select-none",
          todo.completed 
            ? "text-muted-foreground line-through decoration-muted-foreground/50" 
            : "text-foreground"
        )}
      >
        {todo.text}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => removeTodo(todo.id)}
        className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity text-muted-foreground hover:text-destructive hover:bg-destructive/10"
        aria-label="Delete task"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </motion.div>
  );
}