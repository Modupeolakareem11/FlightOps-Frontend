import {
  ShieldCheck,
  Clock3,
  Bell,
  UserCircle2,
} from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 bg-[#07111F] border-b border-slate-800 flex items-center justify-end px-8">

      <div className="flex items-center gap-8">

        {/* System Status */}
        <div className="flex items-center gap-2">
          <ShieldCheck
            size={18}
            className="text-green-400"
          />

          <div>
            <p className="text-[11px] text-slate-400">
              System
            </p>

            <p className="text-green-400 font-semibold">
              Operational
            </p>
          </div>
        </div>

        {/* UTC */}
        <div className="flex items-center gap-2">
          <Clock3
            size={18}
            className="text-white"
          />

          <div>
            <p className="text-[11px] text-slate-400">
              UTC
            </p>

            <p className="text-white font-semibold">
              04:55
            </p>
          </div>
        </div>

        {/* Notification */}
        <button className="relative">
          <Bell
            size={20}
            className="text-yellow-400"
          />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
            3
          </span>
        </button>

        {/* User */}
        <div className="flex items-center gap-3">

          <UserCircle2
            size={40}
            className="text-white"
          />

          <div>
            <p className="text-white font-semibold">
              Pandame Ops
            </p>

            <p className="text-xs text-slate-400">
              Operations Manager
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}