import { Plane, MapPinned, Clock3 } from "lucide-react";

const flights = [
  {
    id: "QR101",
    from: "DOH",
    to: "LHR",
    left: "22%",
    top: "30%",
    status: "En Route",
  },
  {
    id: "QR215",
    from: "DOH",
    to: "DXB",
    left: "58%",
    top: "22%",
    status: "Cruising",
  },
  {
    id: "QR480",
    from: "DOH",
    to: "JFK",
    left: "42%",
    top: "58%",
    status: "Climbing",
  },
];

export default function FlightMap() {
  return (
    <div className="bg-[#111827] rounded-2xl border border-slate-700 overflow-hidden shadow-xl">

      {/* Header */}

      <div className="flex justify-between items-center px-6 py-4 border-b border-slate-700">

        <div>

          <h2 className="text-white text-xl font-bold">
            Live Flight Operations
          </h2>

          <p className="text-slate-400 text-sm">
            Active aircraft monitoring
          </p>

        </div>

        <div className="flex items-center gap-5">

          <div className="flex items-center gap-2 text-slate-300">

            <Clock3 size={16} />

            <span className="text-sm">
              Last Update: 04:55 UTC
            </span>

          </div>

          <MapPinned
            className="text-yellow-400"
            size={26}
          />

        </div>

      </div>

      {/* Map */}

      <div className="relative h-[560px] bg-[#08111D] overflow-hidden">

        {/* Background Grid */}

        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(#334155_1px,transparent_1px),linear-gradient(90deg,#334155_1px,transparent_1px)] bg-[size:45px_45px]" />

        {/* Route Lines */}

        <div className="absolute left-[14%] top-[32%] w-[30%] border-t border-dashed border-yellow-500"></div>

        <div className="absolute left-[44%] top-[24%] w-[22%] border-t border-dashed border-green-500"></div>

        <div className="absolute left-[30%] top-[60%] w-[35%] border-t border-dashed border-blue-500"></div>

        {/* Flights */}

        {flights.map((flight) => (
          <div
            key={flight.id}
            className="absolute"
            style={{
              left: flight.left,
              top: flight.top,
            }}
          >
            <Plane
              size={26}
              className="text-yellow-400 drop-shadow-lg"
            />

            <div className="mt-2 bg-[#111827] rounded-lg px-3 py-2 border border-slate-700 shadow-xl min-w-[120px]">

              <p className="text-white text-xs font-semibold">
                {flight.id}
              </p>

              <p className="text-slate-400 text-[11px]">
                {flight.from} → {flight.to}
              </p>

              <p className="text-green-400 text-[11px]">
                {flight.status}
              </p>

            </div>

          </div>
        ))}

        {/* Bottom Summary */}

        <div className="absolute bottom-5 left-5 right-5 bg-[#111827] border border-slate-700 rounded-xl p-5">

          <div className="grid grid-cols-4 gap-6">

            <Summary
              title="Aircraft Tracked"
              value="128"
              color="text-white"
            />

            <Summary
              title="En Route"
              value="104"
              color="text-green-400"
            />

            <Summary
              title="Delayed"
              value="4"
              color="text-yellow-400"
            />

            <Summary
              title="Diversions"
              value="1"
              color="text-red-400"
            />

          </div>

        </div>

      </div>

    </div>
  );
}

function Summary({ title, value, color }) {
  return (
    <div>
      <p className="text-slate-400 text-sm">
        {title}
      </p>

      <h2 className={`text-2xl font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
}