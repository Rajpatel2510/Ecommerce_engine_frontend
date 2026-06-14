import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Button } from "../../components/ui/Button";

export function OrderSuccess() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-600" aria-hidden="true" />
        <h1 className="mt-5 text-3xl font-black text-slate-950">Order Successful</h1>
        <p className="mt-3 text-slate-500">Your order has been created and is ready for backend fulfillment tracking.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/orders">
            <Button>View orders</Button>
          </Link>
          <Link to="/products">
            <Button variant="secondary">Continue shopping</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
