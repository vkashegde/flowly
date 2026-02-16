import { useState } from 'react';
import Button from '../ui/Button';

const MainFocus = () => {
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  return (
    <div className="bg-navy-900/40 backdrop-blur-sm border border-white/10 rounded-2xl p-8 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-transparent"></div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Content */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-600/20 border border-primary-500/30 mb-4">
            <svg className="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-xs font-semibold text-primary-300">MAIN FOCUS</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-white mb-3">
            Complete the Flowly Design System
          </h2>

          {/* Description */}
          <p className="text-white/60 mb-8 leading-relaxed">
            Ensure all glassmorphic components and neon progress bars are documented for the dev handoff.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-8 mb-8">
            <div>
              <div className="text-3xl font-bold text-white mb-1">02:15:00</div>
              <div className="text-xs text-white/40 uppercase tracking-wider">Spent Today</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-400 mb-1">5 Days</div>
              <div className="text-xs text-white/40 uppercase tracking-wider">Current Streak</div>
            </div>
          </div>

          {/* Timer Button */}
          <Button
            onClick={() => setIsTimerRunning(!isTimerRunning)}
            className="gap-2"
            size="lg"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              {isTimerRunning ? (
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
              ) : (
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              )}
            </svg>
            {isTimerRunning ? 'Stop Timer' : 'Start Timer'}
          </Button>
        </div>

        {/* Right Content - Preview */}
        <div className="flex items-center justify-center">
          <div className="w-full h-64 bg-gradient-to-br from-navy-800/50 to-navy-900/50 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
            <div className="text-white/20 text-sm font-medium">System Architecture Preview</div>
            
            {/* Decorative elements */}
            <div className="absolute top-4 left-4 w-16 h-16 bg-primary-500/10 rounded-lg border border-primary-500/20"></div>
            <div className="absolute bottom-4 right-4 w-24 h-24 bg-primary-500/5 rounded-lg border border-primary-500/10"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainFocus;
