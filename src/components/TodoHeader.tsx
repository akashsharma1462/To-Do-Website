import { Calendar } from "lucide-react";

const TodoHeader = () => {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="text-center mb-8 animate-slide-up">
      <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-4">
        <Calendar className="w-4 h-4 text-primary" />
        <span className="text-sm text-muted-foreground">{formattedDate}</span>
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold mb-2">
        <span className="text-gradient">TaskFlow</span>
      </h1>
      <p className="text-muted-foreground">Organize your day, achieve your goals</p>
    </header>
  );
};

export default TodoHeader;
