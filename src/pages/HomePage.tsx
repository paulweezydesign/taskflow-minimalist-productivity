import React from 'react';
import { format } from 'date-fns';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeToggle } from '@/components/ThemeToggle';
import { TodoInput } from '@/components/todo/TodoInput';
import { TodoItem } from '@/components/todo/TodoItem';
import { TodoFilters } from '@/components/todo/TodoFilters';
import { useTodoStore } from '@/store/useTodoStore';
import { Toaster } from '@/components/ui/sonner';
export function HomePage() {
  const todos = useTodoStore((s) => s.todos);
  const filter = useTodoStore((s) => s.filter);
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });
  const today = new Date();
  const formattedDate = format(today, 'EEEE, MMMM do');
  const hour = today.getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';
  return (
    <div className="min-h-screen bg-background selection:bg-primary/10">
      <ThemeToggle />
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/[0.03] blur-[120px]" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] rounded-full bg-primary/[0.02] blur-[100px]" />
      </div>
      <main className="relative max-w-2xl mx-auto px-6 py-12 md:py-24">
        <header className="mb-12 space-y-1">
          <motion.p 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-sm font-medium text-muted-foreground uppercase tracking-widest"
          >
            {formattedDate}
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            {greeting}
          </motion.h1>
        </header>
        <section className="space-y-6">
          <TodoInput />
          <div className="min-h-[300px]">
            <AnimatePresence mode="popLayout">
              {filteredTodos.length > 0 ? (
                filteredTodos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} />
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20 text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground/40">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                      />
                    </svg>
                  </div>
                  <p className="text-muted-foreground">
                    {filter === 'all' 
                      ? "You're all caught up!" 
                      : filter === 'active' 
                        ? "No active tasks" 
                        : "No completed tasks"}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <TodoFilters />
        </section>
      </main>
      <Toaster richColors position="bottom-center" />
    </div>
  );
}