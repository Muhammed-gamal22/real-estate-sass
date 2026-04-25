import StatsGrid from "@/components/StatsGrid";
import DashboardCharts from "@/components/DashboardCharts";
import RecentLeads from "@/components/RecentLeads";
import RecentProperties from "@/components/RecentProperties";

const Index = () => {
  return (
        <div className="space-y-6">
          <StatsGrid />
          <DashboardCharts />
          <RecentLeads />
          <RecentProperties />
        </div>
  );
};

export default Index;
