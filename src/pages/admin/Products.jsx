import { products } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { productColumns } from "../../constants/tableColumns";

export function ProductsManagement() {
  return (
    <ManagementPage
      title="Products Management"
      description="Review catalog quality, product metadata, seller ownership, and stock state."
      rows={products}
      columns={productColumns}
      createLabel="Add Product"
    />
  );
}
