import { Link, useParams } from "react-router-dom";
import { PackageCheck } from "lucide-react";
import { orders, products } from "../../data/mockData";
import { PageHeader } from "../../components/common/PageHeader";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/formatters";

export function OrderDetails() {
  const { orderId } = useParams();
  const order = orders.find((item) => item.id === orderId) || orders[0];

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title={`Order ${order.id}`} description={`${formatDate(order.date)} · ${order.items} items`} />
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_18rem]">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-950">Shipment</h2>
            <Badge color="blue">{order.status}</Badge>
          </div>
          <div className="mt-5 space-y-4">
            {products.slice(0, order.items).map((product) => (
              <div key={product.id} className="flex gap-3 border-t border-slate-100 pt-4 first:border-t-0 first:pt-0">
                <img src={product.image} alt={product.name} className="h-16 w-16 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <Link to={`/products/${product.id}`} className="font-bold text-slate-950 hover:text-brand-700">
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-slate-500">{product.seller}</p>
                </div>
                <span className="font-bold text-slate-950">{formatCurrency(product.price)}</span>
              </div>
            ))}
          </div>
        </section>
        <aside className="h-max rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <PackageCheck className="h-8 w-8 text-brand-700" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-bold text-slate-950">Total</h2>
          <p className="mt-2 text-2xl font-black text-slate-950">{formatCurrency(order.total)}</p>
          <Button variant="secondary" className="mt-5 w-full">
            Download invoice
          </Button>
        </aside>
      </div>
    </section>
  );
}
