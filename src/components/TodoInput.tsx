import { useState, KeyboardEvent } from "react";
import { Plus } from "lucide-react";
import { Button } from "./ui/button";

interface TodoInputProps {
  onAdd: (text: string) => void;
}

const TodoInput = ({ onAdd }: TodoInputProps) => {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (value.trim()) {
      onAdd(value.trim());
      setValue("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="glass rounded-xl p-2 flex items-center gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
        className="flex-1 bg-transparent px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none"
        aria-label="Add new task"
      />
      <Button
        onClick={handleSubmit}
        disabled={!value.trim()}
        className="shrink-0"
        aria-label="Add task"
      >
        <Plus className="w-5 h-5" />
        <span className="hidden sm:inline">Add Task</span>
      </Button>
    </div>
  );
};

export default TodoInput;
