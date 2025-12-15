import { TrendingUp } from "lucide-react";

interface TodoStatsProps {
  total: number;
  completed: number;
}

const TodoStats = ({ total, completed }: TodoStatsProps) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  if (total === 0) return null;

  return (
    <div className="glass rounded-xl p-4 animate-scale-in">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Progress</span>
        </div>
        <span className="text-sm text-muted-foreground">
          {completed} of {total} tasks
        </span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-amber-400 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-right mt-2 text-xs text-muted-foreground">
        {percentage}% complete
      </p>
    </div>
  );
};

export default TodoStats;
