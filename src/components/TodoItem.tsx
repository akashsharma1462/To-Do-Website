import { Trash2 } from "lucide-react";
import { Todo } from "@/types/todo";
import TodoCheckbox from "./TodoCheckbox";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  index: number;
}

const TodoItem = ({ todo, onToggle, onDelete, index }: TodoItemProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(todo.id);
    }, 300);
  };

  return (
    <div
      className={cn(
        "group glass rounded-xl p-4 flex items-center gap-4 animate-slide-up opacity-0",
        isDeleting && "animate-fade-out"
      )}
      style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
    >
      <TodoCheckbox checked={todo.completed} onChange={() => onToggle(todo.id)} />
      
      <span
        className={cn(
          "flex-1 text-foreground transition-all duration-300",
          todo.completed && "line-through text-muted-foreground"
        )}
      >
        {todo.text}
      </span>
      
      <Button
        variant="icon"
        size="icon"
        onClick={handleDelete}
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        aria-label="Delete task"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default TodoItem;
