import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Plus } from 'lucide-react';
import { useTodoStore } from '@/store/useTodoStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
const todoSchema = z.object({
  text: z.string().min(1, { message: "Task cannot be empty" }).max(100),
});
type TodoFormValues = z.infer<typeof todoSchema>;
export function TodoInput() {
  const addTodo = useTodoStore((s) => s.addTodo);
  const {
    register,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<TodoFormValues>({
    resolver: zodResolver(todoSchema),
    defaultValues: { text: '' },
  });
  const onSubmit = (data: TodoFormValues) => {
    addTodo(data.text);
    reset();
  };
  return (
    <form 
      onSubmit={handleSubmit(onSubmit)}
      className="relative flex items-center gap-2 mb-8"
    >
      <div className="relative flex-1">
        <Input
          {...register('text')}
          placeholder="Add a new task..."
          className="h-14 pl-4 pr-12 text-lg bg-secondary/50 border-transparent focus:border-primary/20 focus:ring-0 rounded-2xl transition-all"
          autoComplete="off"
        />
        <Button
          type="submit"
          disabled={!isValid}
          size="icon"
          className="absolute right-2 top-2 h-10 w-10 rounded-xl bg-primary text-primary-foreground hover:scale-105 transition-transform disabled:opacity-0"
        >
          <Plus className="w-5 h-5" />
        </Button>
      </div>
    </form>
  );
}