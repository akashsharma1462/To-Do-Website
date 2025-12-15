import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface TodoCheckboxProps {
  checked: boolean;
  onChange: () => void;
}

const TodoCheckbox = ({ checked, onChange }: TodoCheckboxProps) => {
  return (
    <button
      onClick={onChange}
      className={cn(
        "relative w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center group",
        checked
          ? "bg-success border-success"
          : "border-muted-foreground/40 hover:border-primary/60"
      )}
      aria-label={checked ? "Mark as incomplete" : "Mark as complete"}
    >
      {checked && (
        <Check className="w-3.5 h-3.5 text-success-foreground animate-scale-in" strokeWidth={3} />
      )}
      {!checked && (
        <span className="absolute inset-0 rounded-full bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
    </button>
  );
};

export default TodoCheckbox;
