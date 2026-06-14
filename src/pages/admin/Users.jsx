import { users } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { userColumns } from "../../constants/tableColumns";

export function UsersManagement() {
  return (
    <ManagementPage
      title="Users Management"
      description="Search, filter, export, and bulk manage customer accounts."
      rows={users.filter((user) => user.role === "Customer")}
      columns={userColumns}
      createLabel="Add User"
    />
  );
}
