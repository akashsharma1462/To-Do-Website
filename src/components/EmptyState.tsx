import { CheckCircle2, ListTodo, Sparkles } from "lucide-react";
import { FilterType } from "@/types/todo";

interface EmptyStateProps {
  filter: FilterType;
}

const EmptyState = ({ filter }: EmptyStateProps) => {
  const content = {
    all: {
      icon: ListTodo,
      title: "No tasks yet",
      description: "Add your first task to get started on your productive journey!",
    },
    active: {
      icon: Sparkles,
      title: "All caught up!",
      description: "You've completed all your tasks. Time to celebrate! 🎉",
    },
    completed: {
      icon: CheckCircle2,
      title: "No completed tasks",
      description: "Complete some tasks to see them here.",
    },
  };

  const { icon: Icon, title, description } = content[filter];

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-scale-in">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse-ring" />
        <div className="relative glass w-20 h-20 rounded-full flex items-center justify-center animate-float">
          <Icon className="w-10 h-10 text-primary" />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground max-w-xs">{description}</p>
    </div>
  );
};

export default EmptyState;
