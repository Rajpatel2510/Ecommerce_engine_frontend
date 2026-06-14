import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { CreditCard } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useCartStore } from "../../store/cartStore";
import { formatCurrency } from "../../utils/currency";

export function Checkout() {
  const navigate = useNavigate();
  const totals = useCartStore((state) => state.totals());
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  function onSubmit() {
    navigate("/payment");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Checkout" description="Confirm shipping details and proceed to payment." />
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Full name" error={errors.name?.message} {...register("name", { required: "Name is required" })} />
            <Input label="Phone" error={errors.phone?.message} {...register("phone", { required: "Phone is required" })} />
            <Input label="Address line" className="sm:col-span-2" error={errors.address?.message} {...register("address", { required: "Address is required" })} />
            <Input label="City" error={errors.city?.message} {...register("city", { required: "City is required" })} />
            <Input label="Pincode" error={errors.pincode?.message} {...register("pincode", { required: "Pincode is required" })} />
          </div>
        </section>
        <aside className="h-max rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-950">Payable Amount</h2>
          <p className="mt-3 text-3xl font-black text-slate-950">{formatCurrency(totals.total)}</p>
          <Button type="submit" icon={CreditCard} className="mt-5 w-full">
            Continue to payment
          </Button>
        </aside>
      </form>
    </section>
  );
}
