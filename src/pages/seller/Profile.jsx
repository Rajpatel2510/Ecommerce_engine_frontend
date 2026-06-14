import { useForm } from "react-hook-form";
import { Save } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export function SellerProfile() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      storeName: "AudioMart",
      email: "ops@audiomart.example",
      gst: "29ABCDE1234F1Z5",
      supportPhone: "+91 99887 76655"
    }
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Seller Profile" description="Store identity, compliance, and support contact details." />
      <form onSubmit={handleSubmit(() => {})} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Store name" {...register("storeName")} />
          <Input label="Support email" {...register("email")} />
          <Input label="GSTIN" {...register("gst")} />
          <Input label="Support phone" {...register("supportPhone")} />
        </div>
        <Button type="submit" icon={Save} className="mt-5">
          Save profile
        </Button>
      </form>
    </div>
  );
}
