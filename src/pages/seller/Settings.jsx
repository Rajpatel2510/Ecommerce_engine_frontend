import { Save } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";

export function SellerSettings() {
  return (
    <div className="space-y-6">
      <PageHeader title="Seller Settings" description="Operational preferences for inventory, order handling, and payout visibility." />
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Default fulfillment"
            options={[
              { label: "Marketplace logistics", value: "marketplace" },
              { label: "Self ship", value: "self" }
            ]}
          />
          <Select
            label="Low stock threshold"
            options={[
              { label: "10 units", value: "10" },
              { label: "20 units", value: "20" },
              { label: "50 units", value: "50" }
            ]}
          />
        </div>
        <div className="mt-5 space-y-3">
          {["Auto-approve returns", "Daily payout summary", "Low stock alerts"].map((item) => (
            <label key={item} className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-sm font-semibold text-slate-700">
              {item}
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
            </label>
          ))}
        </div>
        <Button icon={Save} className="mt-5">
          Save settings
        </Button>
      </section>
    </div>
  );
}
