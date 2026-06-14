import { coupons } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { couponColumns } from "../../constants/tableColumns";

export function SellerCoupons() {
  return (
    <ManagementPage
      title="Coupons"
      description="Create, pause, export, and measure seller coupon performance."
      rows={coupons}
      columns={couponColumns}
      createLabel="Create Coupon"
    />
  );
}
