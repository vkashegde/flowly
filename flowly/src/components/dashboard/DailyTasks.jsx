import { useState } from 'react';

const DailyTasks = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Review dashboard wireframes',
      priority: 'high',
      completed: true
    },
    {
      id: 2,
      title: 'Audit accessibility contrast',
      priority: 'medium',
      completed: false
    },
    {
      id: 3,
      title: 'Update habit tracking icons',
      priority: 'low',
      completed: false
    }
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-primary-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-teal-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getPriorityLabel = (priority) => {
    return priority.charAt(0).toUpperCase() + priority.slice(1) + ' Priority';
  };

  return (
    <div className="bg-navy-900/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white">Daily Tasks</h3>
        <button className="text-primary-400 hover:text-primary-300 font-semibold text-sm transition-colors">
          Add New
        </button>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-navy-800/40 border border-white/5 rounded-xl p-4 hover:bg-navy-800/60 hover:border-white/10 transition-all cursor-pointer group"
          >
            <div className="flex items-start gap-4">
              {/* Checkbox */}
              <button
                onClick={() => toggleTask(task.id)}
                className="mt-0.5 flex-shrink-0"
              >
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-primary-500 border-primary-500'
                      : 'border-primary-500/50 group-hover:border-primary-500'
                  }`}
                >
                  {task.completed && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </button>

              {/* Task Content */}
              <div className="flex-1 min-w-0">
                <p
                  className={`font-medium mb-2 transition-all ${
                    task.completed
                      ? 'text-white/40 line-through'
                      : 'text-white'
                  }`}
                >
                  {task.title}
                </p>

                {/* Priority Badge */}
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`}></div>
                  <span className="text-xs text-white/60">{getPriorityLabel(task.priority)}</span>
                </div>
              </div>

              {/* More Options */}
              <button className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5 text-white/40 hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyTasks;
