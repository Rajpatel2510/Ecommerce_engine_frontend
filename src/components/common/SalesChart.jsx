export function SalesChart({ title = "Monthly Sales", values = [] }) {
  const max = Math.max(...values, 1);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950">{title}</h2>
          <p className="text-sm text-slate-500">Revenue trend by month</p>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">+12.4%</span>
      </div>
      <div className="flex h-64 items-end gap-2">
        {values.map((value, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-52 w-full items-end rounded-lg bg-slate-100 p-1">
              <div
                className="w-full rounded-md bg-brand-600"
                style={{ height: `${Math.max((value / max) * 100, 8)}%` }}
                title={`${value}`}
              />
            </div>
            <span className="text-xs font-semibold text-slate-500">{index + 1}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
