import { FilterType } from "@/types/todo";
import { cn } from "@/lib/utils";

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: { all: number; active: number; completed: number };
}

const filters: { key: FilterType; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Done" },
];

const TodoFilter = ({ filter, onFilterChange, counts }: TodoFilterProps) => {
  return (
    <div className="flex items-center gap-1 p-1 glass rounded-xl">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
            filter === key
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          )}
        >
          {label}
          <span className="ml-1.5 opacity-60">({counts[key]})</span>
        </button>
      ))}
    </div>
  );
};

export default TodoFilter;
