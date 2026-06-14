import { useNavigate } from "react-router-dom";
import { products } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { sellerProductColumns } from "../../constants/tableColumns";

export function SellerProductsList() {
  const navigate = useNavigate();

  return (
    <ManagementPage
      title="Products List"
      description="Create, edit, export, filter, and bulk manage seller catalog items."
      rows={products}
      columns={sellerProductColumns}
      createLabel="Add Product"
      onCreate={() => navigate("/seller/products/new")}
    />
  );
}
