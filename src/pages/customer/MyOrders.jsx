import { orders } from "../../data/mockData";
import { OrderCard } from "../../components/cards/OrderCard";
import { PageHeader } from "../../components/common/PageHeader";

export function MyOrders() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="My Orders" description="Track marketplace purchases, invoices, and fulfillment statuses." />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </section>
  );
}
