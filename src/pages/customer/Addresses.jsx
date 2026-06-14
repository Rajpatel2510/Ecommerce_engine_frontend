import { useForm } from "react-hook-form";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";
import { IconButton } from "../../components/ui/IconButton";
import { Input } from "../../components/ui/Input";
import { useUserProfileStore } from "../../store/userProfileStore";

export function Addresses() {
  const addresses = useUserProfileStore((state) => state.addresses);
  const addAddress = useUserProfileStore((state) => state.addAddress);
  const removeAddress = useUserProfileStore((state) => state.removeAddress);
  const { register, handleSubmit, reset } = useForm();

  function onSubmit(values) {
    addAddress(values);
    reset();
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Address Management" description="Save delivery addresses for faster checkout." />
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_24rem]">
        <div className="grid gap-3">
          {addresses.map((address) => (
            <article key={address.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="flex items-center gap-2 font-bold text-slate-950">
                    <MapPin className="h-4 w-4 text-brand-700" aria-hidden="true" />
                    {address.name}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">{address.line}, {address.city} - {address.pincode}</p>
                </div>
                <IconButton icon={Trash2} label="Remove address" onClick={() => removeAddress(address.id)} />
              </div>
            </article>
          ))}
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="h-max rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="space-y-4">
            <Input label="Label" {...register("name")} />
            <Input label="Address line" {...register("line")} />
            <Input label="City" {...register("city")} />
            <Input label="Pincode" {...register("pincode")} />
          </div>
          <Button type="submit" icon={Plus} className="mt-5 w-full">
            Add address
          </Button>
        </form>
      </div>
    </section>
  );
}
