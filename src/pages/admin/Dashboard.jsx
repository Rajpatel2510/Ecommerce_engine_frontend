import { ClipboardList, Store, Users, WalletCards } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { SalesChart } from "../../components/common/SalesChart";
import { Loader } from "../../components/loaders/Loader";
import { StatCard } from "../../components/ui/StatCard";
import { useAdminDashboard } from "../../hooks/useDashboardMetrics";

const icons = [Users, Store, ClipboardList, WalletCards];

export function AdminDashboard() {
  const { data, isLoading } = useAdminDashboard();

  if (isLoading || !data) {
    return <Loader label="Loading admin dashboard" />;
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Admin Dashboard" description="Platform users, sellers, orders, revenue, product statistics, and recent activity." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((metric, index) => (
          <StatCard key={metric.label} {...metric} icon={icons[index]} />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <SalesChart title="Platform Analytics" values={data.trend} />
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-950">Recent Activities</h2>
          <div className="mt-4 space-y-3">
            {data.activity.map((item) => (
              <p key={item} className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                {item}
              </p>
            ))}
          </div>
        </section>
      </div>
      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Active listings", "28,410"],
          ["Pending approvals", "324"],
          ["Open disputes", "18"]
        ].map(([label, value]) => (
          <article key={label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-black text-slate-950">{value}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
