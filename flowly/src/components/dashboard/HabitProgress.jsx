const HabitProgress = () => {
  const habits = [
    {
      name: 'Deep Work',
      percentage: 75,
      color: 'from-primary-500 to-primary-600'
    },
    {
      name: 'Hydration',
      percentage: 50,
      color: 'from-teal-500 to-emerald-500'
    }
  ];

  return (
    <div className="bg-navy-900/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-white mb-6">Habit Progress</h3>

      <div className="grid grid-cols-2 gap-6">
        {habits.map((habit, index) => (
          <div key={index} className="flex flex-col items-center">
            {/* Circular Progress */}
            <div className="relative w-32 h-32 mb-4">
              {/* Background Circle */}
              <svg className="transform -rotate-90" width="128" height="128">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-navy-800/50"
                />
                {/* Progress Circle */}
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="url(#gradient-${index})"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - habit.percentage / 100)}`}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" className={`${habit.color.split(' ')[0].replace('from-', 'text-')}`} stopColor="currentColor" />
                    <stop offset="100%" className={`${habit.color.split(' ')[1].replace('to-', 'text-')}`} stopColor="currentColor" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Percentage Text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">{habit.percentage}%</span>
              </div>
            </div>

            {/* Habit Name */}
            <p className="text-white/80 font-medium text-sm">{habit.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HabitProgress;
