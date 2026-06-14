import { Download } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { SalesChart } from "../../components/common/SalesChart";
import { Button } from "../../components/ui/Button";
import { salesTrend } from "../../data/mockData";

export function ReportsAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        description="Platform revenue, product performance, category velocity, seller growth, and retention trends."
        actions={<Button icon={Download}>Export analytics</Button>}
      />
      <SalesChart title="Platform Revenue" values={salesTrend.map((value) => value + 40)} />
      <section className="grid gap-4 md:grid-cols-4">
        {[
          ["Conversion", "4.8%"],
          ["GMV", "₹7.8Cr"],
          ["Refund rate", "1.9%"],
          ["Repeat buyers", "42%"]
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
