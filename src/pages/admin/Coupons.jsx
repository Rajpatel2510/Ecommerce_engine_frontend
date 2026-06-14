import { coupons } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { couponColumns } from "../../constants/tableColumns";

export function CouponsManagement() {
  return (
    <ManagementPage
      title="Coupons Management"
      description="Create, audit, pause, and export platform and seller coupon campaigns."
      rows={coupons}
      columns={couponColumns}
      createLabel="Add Coupon"
    />
  );
}
