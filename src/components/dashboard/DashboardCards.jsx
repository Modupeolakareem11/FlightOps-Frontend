import {
  Plane,
  Clock3,
  Globe,
  TriangleAlert,
} from "lucide-react";

import KPICard from "../cards/KPICard";

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-4 gap-6">

      <KPICard
        title="Active Flights"
        value="128"
        subtitle="+12 today"
        icon={<Plane className="text-black" />}
      />

      <KPICard
        title="Delayed Flights"
        value="4"
        subtitle="2 new"
        icon={<Clock3 className="text-black" />}
      />

      <KPICard
        title="Airports"
        value="42"
        subtitle="Connected"
        icon={<Globe className="text-black" />}
      />

      <KPICard
        title="Alerts"
        value="3"
        subtitle="Needs attention"
        icon={<TriangleAlert className="text-black" />}
      />

    </div>
  );
}