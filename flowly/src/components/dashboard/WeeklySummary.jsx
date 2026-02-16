const WeeklySummary = () => {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const productivity = [40, 60, 80, 95, 100, 50, 30];

  return (
    <div className="bg-navy-900/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-white mb-6">Weekly Summary</h3>

      {/* Chart */}
      <div className="mb-6">
        <div className="flex items-end justify-between h-40 gap-2">
          {productivity.map((value, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              {/* Bar */}
              <div className="w-full bg-navy-800/30 rounded-t-lg relative overflow-hidden" style={{ height: '100%' }}>
                <div
                  className="absolute bottom-0 w-full bg-gradient-to-t from-teal-500/60 to-teal-400/40 rounded-t-lg transition-all duration-500"
                  style={{ height: `${value}%` }}
                ></div>
              </div>
              {/* Day Label */}
              <span className="text-xs text-white/40 font-medium">{days[index]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <span className="text-white/60 text-sm">Avg. productivity</span>
        <span className="text-emerald-400 font-semibold text-sm">+12%</span>
      </div>
    </div>
  );
};

export default WeeklySummary;
