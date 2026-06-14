import { Download } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { SalesChart } from "../../components/common/SalesChart";
import { Button } from "../../components/ui/Button";
import { salesTrend } from "../../data/mockData";

export function SellerReports() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Sales, revenue, conversion, and product performance analytics."
        actions={<Button icon={Download}>Export report</Button>}
      />
      <SalesChart title="Revenue Analytics" values={salesTrend} />
      <section className="grid gap-4 md:grid-cols-3">
        {["Gross revenue", "Average order value", "Return rate"].map((item, index) => (
          <article key={item} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">{item}</p>
            <p className="mt-2 text-2xl font-black text-slate-950">{["₹18.6L", "₹2,420", "2.8%"][index]}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
