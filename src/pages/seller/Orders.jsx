import { orders } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { orderColumns } from "../../constants/tableColumns";

export function SellerOrders() {
  return (
    <ManagementPage
      title="Orders Management"
      description="Track processing, shipped, delivered, returned, and refunded seller orders."
      rows={orders}
      columns={orderColumns}
    />
  );
}
