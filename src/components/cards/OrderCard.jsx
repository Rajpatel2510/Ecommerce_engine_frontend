import { Link } from "react-router-dom";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/formatters";
import { Badge } from "../ui/Badge";

const colors = {
  Processing: "amber",
  Shipped: "blue",
  Delivered: "green",
  Returned: "rose"
};

export function OrderCard({ order }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to={`/orders/${order.id}`} className="font-bold text-slate-950 hover:text-brand-700">
            {order.id}
          </Link>
          <p className="mt-1 text-sm text-slate-500">{formatDate(order.date)} · {order.items} items</p>
        </div>
        <Badge color={colors[order.status] || "slate"}>{order.status}</Badge>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
        <span className="text-sm text-slate-500">{order.customer}</span>
        <span className="font-bold text-slate-950">{formatCurrency(order.total)}</span>
      </div>
    </article>
  );
}
