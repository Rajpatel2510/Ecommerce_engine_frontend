import { ArrowUpRight } from "lucide-react";
import { cn } from "../../utils/cn";

export function StatCard({ label, value, delta, icon: Icon, className }) {
  return (
    <article className={cn("rounded-lg border border-slate-200 bg-white p-4 shadow-sm", className)}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
        </div>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
          {Icon ? <Icon className="h-5 w-5" aria-hidden="true" /> : <ArrowUpRight className="h-5 w-5" aria-hidden="true" />}
        </span>
      </div>
      {delta ? <p className="mt-3 text-sm font-semibold text-emerald-600">{delta} vs last period</p> : null}
    </article>
  );
}
