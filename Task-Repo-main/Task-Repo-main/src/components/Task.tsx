import { Check, Trash2 } from 'lucide-react';
import { Task as TaskType } from '../types/task';

interface TaskProps {
  task: TaskType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function Task({ task, onToggle, onDelete }: TaskProps) {
  return (
    <div
      className={`group flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200 dark:border-gray-700 ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      <button
        onClick={() => onToggle(task.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all duration-200 flex items-center justify-center ${
          task.completed
            ? 'bg-green-500 border-green-500'
            : 'border-gray-300 dark:border-gray-600 hover:border-green-500'
        }`}
      >
        {task.completed && <Check className="w-4 h-4 text-white" />}
      </button>

      <span
        className={`flex-1 text-gray-800 dark:text-gray-200 transition-all duration-200 ${
          task.completed ? 'line-through text-gray-500 dark:text-gray-500' : ''
        }`}
      >
        {task.text}
      </span>

      <button
        onClick={() => onDelete(task.id)}
        className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
        aria-label="Delete task"
      >
        <Trash2 className="w-4 h-4 text-red-500" />
      </button>
    </div>
  );
}
