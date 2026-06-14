import { products } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { inventoryColumns } from "../../constants/tableColumns";

const inventory = products.map((product) => ({
  id: product.id,
  name: product.name,
  stock: product.stock,
  status: product.stock < 20 ? "Low Stock" : "Available"
}));

export function Inventory() {
  return (
    <ManagementPage
      title="Inventory Management"
      description="Monitor stock levels and low inventory alerts across seller products."
      rows={inventory}
      columns={inventoryColumns}
    />
  );
}
