import { Save } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";

export function Settings() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Settings" description="Personalize customer preferences and communication settings." />
      <section className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Language"
            options={[
              { label: "English", value: "en" },
              { label: "Hindi", value: "hi" }
            ]}
          />
          <Select
            label="Currency"
            options={[
              { label: "INR", value: "INR" },
              { label: "USD", value: "USD" }
            ]}
          />
        </div>
        <div className="mt-5 space-y-3">
          {["Email notifications", "SMS updates", "Personalized recommendations"].map((item) => (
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
    </section>
  );
}
