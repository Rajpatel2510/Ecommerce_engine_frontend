import { users } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { userColumns } from "../../constants/tableColumns";

export function SellersManagement() {
  return (
    <ManagementPage
      title="Sellers Management"
      description="Review seller onboarding, verification, status, and account operations."
      rows={users.filter((user) => user.role === "Seller")}
      columns={userColumns}
      createLabel="Add Seller"
    />
  );
}
