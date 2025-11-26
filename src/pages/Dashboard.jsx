import {
  DashboardHeader,
  PortfolioSummary,
  YieldTiers,
  IncomeChart,
  HealthMetrics,
  ActivityFeed,
} from '../components/dashboard';
import { userData } from '../data/dummyData';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 overflow-x-hidden">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 w-full box-border">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            Welcome back, {userData.user.name}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Here's how your portfolio is performing
          </p>
        </div>

        {/* Main Grid */}
        <div className="space-y-6">
          {/* Portfolio Summary - Full Width */}
          <PortfolioSummary />

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-6">
            <YieldTiers />
            <IncomeChart />
          </div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-6">
            <HealthMetrics />
            <ActivityFeed />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

