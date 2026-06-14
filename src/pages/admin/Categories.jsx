import { categories } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { categoryColumns } from "../../constants/tableColumns";

export function CategoriesManagement() {
  return (
    <ManagementPage
      title="Categories Management"
      description="Manage department hierarchy, slugs, product counts, and marketplace merchandising."
      rows={categories}
      columns={categoryColumns}
      createLabel="Add Category"
    />
  );
}
