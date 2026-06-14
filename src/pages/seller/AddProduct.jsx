import { PageHeader } from "../../components/common/PageHeader";
import { ProductEditorForm } from "../../components/forms/ProductEditorForm";

export function AddProduct() {
  return (
    <div className="space-y-6">
      <PageHeader title="Add Product" description="Create a seller catalog item with pricing, inventory, images, and category details." />
      <ProductEditorForm />
    </div>
  );
}
