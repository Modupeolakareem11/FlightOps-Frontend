export default function KPICard({
  title,
  value,
  subtitle,
  icon,
}) {
  return (
    <div className="bg-[#111E2F] rounded-2xl border border-slate-700 p-6 hover:border-yellow-400 transition-all duration-300">

      <div className="flex justify-between items-start">

        <div>

          <p className="text-slate-400 text-sm">
            {title}
          </p>

          <h2 className="text-4xl font-bold text-white mt-2">
            {value}
          </h2>

          <p className="text-green-400 text-sm mt-3">
            {subtitle}
          </p>

        </div>

        <div className="w-12 h-12 rounded-xl bg-yellow-400 flex items-center justify-center">

          {icon}

        </div>

      </div>

    </div>
  );
}