import {
  LayoutDashboard,
  Plane,
  FileText,
  Radio,
  Map,
  BrainCircuit,
  BarChart3,
  Settings,
} from "lucide-react";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Flights", icon: Plane },
  { name: "OFP Parser", icon: FileText },
  { name: "NOTAM Parser", icon: Radio },
  { name: "Flight Map", icon: Map },
  { name: "AI Operations", icon: BrainCircuit },
  { name: "Reports", icon: BarChart3 },
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-60 bg-[#F4C430] flex flex-col shadow-2xl">

      {/* Logo */}
      <div className="px-6 pt-8 pb-10">
        <h1 className="text-4xl font-extrabold text-black tracking-tight">
          FlightOps
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4">

        {menu.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={index}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl mb-3 transition-all duration-200
                ${
                  index === 0
                    ? "bg-black text-white shadow-lg"
                    : "text-black hover:bg-yellow-300"
                }`}
            >
              <Icon size={20} />

              <span className="font-medium text-[16px]">
                {item.name}
              </span>
            </button>
          );
        })}

      </nav>

      {/* User */}
      <div className="border-t border-yellow-500 px-5 py-6">

        <h3 className="font-semibold text-black text-lg">
          Pandame Ops
        </h3>

        <p className="text-sm text-black/70 mt-1">
          Operations Manager
        </p>

      </div>

    </aside>
  );
}