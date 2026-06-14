import { Boxes, ClipboardList, Package, WalletCards } from "lucide-react";
import { DataTable } from "../../components/tables/DataTable";
import { PageHeader } from "../../components/common/PageHeader";
import { SalesChart } from "../../components/common/SalesChart";
import { Loader } from "../../components/loaders/Loader";
import { StatCard } from "../../components/ui/StatCard";
import { orderColumns } from "../../constants/tableColumns";
import { useSellerDashboard } from "../../hooks/useDashboardMetrics";

const icons = [Package, ClipboardList, WalletCards, Boxes];

export function SellerDashboard() {
  const { data, isLoading } = useSellerDashboard();

  if (isLoading || !data) {
    return <Loader label="Loading seller dashboard" />;
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Seller Dashboard" description="Products, orders, revenue, stock alerts, and recent marketplace activity." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((metric, index) => (
          <StatCard key={metric.label} {...metric} icon={icons[index]} />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <SalesChart values={data.trend} />
        <DataTable title="Recent Orders" rows={data.recentOrders} columns={orderColumns} pageSize={4} />
      </div>
    </div>
  );
}
