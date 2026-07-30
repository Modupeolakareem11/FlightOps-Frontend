import Layout from "../components/layout/Layout";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardCards from "../components/dashboard/DashboardCards";
import RecentAlerts from "../components/dashboard/RecentAlerts";
import FlightMap from "../components/dashboard/FlightMap";
import OFPParser from "../components/dashboard/OFPParser";

export default function Dashboard() {
  return (
    <Layout>
      <div className="px-8 pt-4 pb-8">

        <DashboardHeader />

        <DashboardCards />

        {/* Flight Map + Recent Alerts */}

        <div className="grid grid-cols-3 gap-6 mt-6">

          <div className="col-span-2">
            <FlightMap />
          </div>

          <RecentAlerts />

        </div>

        {/* OFP Parser */}

        <div className="mt-6">
          <OFPParser />
        </div>

      </div>
    </Layout>
  );
}