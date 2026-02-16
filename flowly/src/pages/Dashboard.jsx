import DashboardHeader from '../components/dashboard/DashboardHeader';
import MainFocus from '../components/dashboard/MainFocus';
import DailyTasks from '../components/dashboard/DailyTasks';
import HabitProgress from '../components/dashboard/HabitProgress';
import WeeklySummary from '../components/dashboard/WeeklySummary';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-navy-950">
      <div className="p-8">
        <DashboardHeader />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Left Side (2 columns) */}
          <div className="lg:col-span-2 space-y-6">
            <MainFocus />
            <DailyTasks />
          </div>

          {/* Sidebar - Right Side (1 column) */}
          <div className="space-y-6">
            <HabitProgress />
            <WeeklySummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
