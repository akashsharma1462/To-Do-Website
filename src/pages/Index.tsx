import { useTodos } from "@/hooks/useTodos";
import TodoHeader from "@/components/TodoHeader";
import TodoInput from "@/components/TodoInput";
import TodoFilter from "@/components/TodoFilter";
import TodoItem from "@/components/TodoItem";
import TodoStats from "@/components/TodoStats";
import EmptyState from "@/components/EmptyState";

const Index = () => {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    counts,
  } = useTodos();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 container max-w-2xl mx-auto px-4 py-12">
        <TodoHeader />
        
        <div className="space-y-6">
          <TodoInput onAdd={addTodo} />
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <TodoFilter
              filter={filter}
              onFilterChange={setFilter}
              counts={counts}
            />
          </div>

          <TodoStats total={counts.all} completed={counts.completed} />

          <div className="space-y-3">
            {todos.length === 0 ? (
              <EmptyState filter={filter} />
            ) : (
              todos.map((todo, index) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  index={index}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
