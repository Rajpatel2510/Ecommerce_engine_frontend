import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { EmptyState } from "../../components/common/EmptyState";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";
import { IconButton } from "../../components/ui/IconButton";
import { useCartStore } from "../../store/cartStore";
import { formatCurrency } from "../../utils/currency";

export function Cart() {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const totals = useCartStore((state) => state.totals());

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Cart" description="Review quantities, discounts, delivery, and order total." />
      {items.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="Your cart is empty" actionLabel="Shop products" onAction={() => navigate("/products")} />
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-3">
            {items.map((item) => (
              <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex gap-4">
                  <img src={item.image} alt={item.name} className="h-24 w-24 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <Link to={`/products/${item.id}`} className="font-bold text-slate-950 hover:text-brand-700">
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm text-slate-500">{item.brand}</p>
                    <p className="mt-2 font-bold text-slate-950">{formatCurrency(item.price)}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <IconButton icon={Minus} label="Decrease quantity" onClick={() => updateQuantity(item.id, item.quantity - 1)} />
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <IconButton icon={Plus} label="Increase quantity" onClick={() => updateQuantity(item.id, item.quantity + 1)} />
                      <IconButton icon={Trash2} label="Remove item" onClick={() => removeItem(item.id)} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="h-max rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Order Summary</h2>
            <div className="mt-4 space-y-3 text-sm">
              <p className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></p>
              <p className="flex justify-between"><span>Discount</span><span className="text-emerald-600">-{formatCurrency(totals.discount)}</span></p>
              <p className="flex justify-between"><span>Delivery</span><span>{formatCurrency(totals.delivery)}</span></p>
              <p className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-950">
                <span>Total</span><span>{formatCurrency(totals.total)}</span>
              </p>
            </div>
            <Button className="mt-5 w-full" onClick={() => navigate("/checkout")}>
              Checkout
            </Button>
          </aside>
        </div>
      )}
    </section>
  );
}
