import Container from '../ui/Container';
import Card from '../ui/Card';

const Features = () => {
  const mainFeatures = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
        </svg>
      ),
      title: 'Unified Planning',
      description: 'See your tasks and calendar in one view. Drag and drop your priority items directly onto your schedule.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      title: 'Habit Mastery',
      description: 'Track your routines with visual streaks and data-driven insights that show your progress over time.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Deep Work Focus',
      description: 'Minimize distractions with a clean interface. Toggle "Zen Mode" to hide everything but your current priority.',
    },
  ];

  return (
    <section id="features" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/50 to-navy-950"></div>

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Redefine Your Workflow
          </h2>
          <p className="text-lg text-white/60">
            Experience a productivity suite that feels like a natural extension of your mind. Minimalist by design, powerful by choice.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {mainFeatures.map((feature, index) => (
            <Card
              key={index}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-primary-400 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Large Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12">
          {/* Task Management */}
          <Card className="p-0 overflow-hidden group">
            <div className="aspect-video bg-gradient-to-br from-gray-800/30 to-gray-900/30 relative overflow-hidden">
              {/* Simple Task List Visual */}
              <div className="absolute inset-0 p-8 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-6 w-32 bg-white/10 rounded"></div>
                  <div className="w-8 h-8 bg-white/5 rounded"></div>
                </div>
                <div className="space-y-3 flex-1">
                  <div className="bg-navy-800/60 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded border-2 border-primary-400"></div>
                      <div className="h-3 bg-white/20 rounded flex-1"></div>
                    </div>
                  </div>
                  <div className="bg-navy-800/60 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded border-2 border-primary-400 bg-primary-400"></div>
                      <div className="h-3 bg-white/10 rounded flex-1 line-through"></div>
                    </div>
                  </div>
                  <div className="bg-navy-800/60 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded border-2 border-primary-400"></div>
                      <div className="h-3 bg-white/20 rounded flex-1"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                Task Management
              </h3>
              <p className="text-white/60">
                Lightning fast entries with smart shortcuts.
              </p>
            </div>
          </Card>

          {/* Weekly Insights */}
          <Card className="p-0 overflow-hidden group">
            <div className="aspect-video bg-gradient-to-br from-teal-900/20 to-emerald-900/20 relative overflow-hidden">
              {/* Simple Chart Visual */}
              <div className="absolute inset-0 p-8 flex flex-col">
                <div className="h-6 w-40 bg-white/10 rounded mb-6"></div>
                <div className="flex-1 flex items-end justify-between gap-4 pb-4">
                  <div className="flex-1 flex flex-col justify-end">
                    <div className="bg-teal-500/40 rounded-t-lg" style={{ height: '40%' }}></div>
                  </div>
                  <div className="flex-1 flex flex-col justify-end">
                    <div className="bg-teal-500/40 rounded-t-lg" style={{ height: '60%' }}></div>
                  </div>
                  <div className="flex-1 flex flex-col justify-end">
                    <div className="bg-teal-500/40 rounded-t-lg" style={{ height: '80%' }}></div>
                  </div>
                  <div className="flex-1 flex flex-col justify-end">
                    <div className="bg-teal-500/50 rounded-t-lg" style={{ height: '95%' }}></div>
                  </div>
                  <div className="flex-1 flex flex-col justify-end">
                    <div className="bg-teal-500/60 rounded-t-lg shadow-lg shadow-teal-500/30" style={{ height: '100%' }}></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                Weekly Insights
              </h3>
              <p className="text-white/60">
                Understand your energy levels and focus patterns.
              </p>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
};

export default Features;
