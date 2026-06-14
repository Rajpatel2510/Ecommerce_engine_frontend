import { orders } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { orderColumns } from "../../constants/tableColumns";

export function OrdersManagement() {
  return (
    <ManagementPage
      title="Orders Management"
      description="Search and manage marketplace orders across sellers and customers."
      rows={orders}
      columns={orderColumns}
    />
  );
}
