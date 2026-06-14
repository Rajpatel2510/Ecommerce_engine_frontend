import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { paymentService } from "../../services/paymentService";
import { useCartStore } from "../../store/cartStore";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export function Payment() {
  const navigate = useNavigate();
  const totals = useCartStore((state) => state.totals());
  const clearCart = useCartStore((state) => state.clearCart);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit } = useForm();

  async function onSubmit(values) {
    setIsLoading(true);
    await paymentService.createPaymentIntent({ amount: totals.total });
    await paymentService.confirmPayment(values);
    clearCart();
    setIsLoading(false);
    navigate("/order-success");
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Payment" description="Secure payment placeholder UI ready for gateway integration." />
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Cardholder name" {...register("name")} />
          <Input label="Card number" placeholder="4242 4242 4242 4242" {...register("card")} />
          <Input label="Expiry" placeholder="MM/YY" {...register("expiry")} />
          <Input label="CVV" type="password" {...register("cvv")} />
        </div>
        <Button type="submit" icon={ShieldCheck} className="mt-5 w-full" isLoading={isLoading}>
          Pay securely
        </Button>
      </form>
    </section>
  );
}
