import { Save } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";

export function SystemSettings() {
  return (
    <div className="space-y-6">
      <PageHeader title="System Settings" description="Configure marketplace policies, commission defaults, and operational controls." />
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Marketplace name" defaultValue="MarketFlow" />
          <Input label="Default commission" defaultValue="12%" />
          <Select
            label="Seller approval"
            options={[
              { label: "Manual review", value: "manual" },
              { label: "Auto approve verified", value: "auto" }
            ]}
          />
          <Select
            label="Return window"
            options={[
              { label: "7 days", value: "7" },
              { label: "10 days", value: "10" },
              { label: "30 days", value: "30" }
            ]}
          />
        </div>
        <div className="mt-5 space-y-3">
          {["Maintenance mode", "Product moderation", "Audit notifications"].map((item, index) => (
            <label key={item} className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-sm font-semibold text-slate-700">
              {item}
              <input type="checkbox" defaultChecked={index > 0} className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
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
