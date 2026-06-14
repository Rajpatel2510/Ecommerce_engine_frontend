import { useParams } from "react-router-dom";
import { products } from "../../data/mockData";
import { PageHeader } from "../../components/common/PageHeader";
import { ProductEditorForm } from "../../components/forms/ProductEditorForm";

export function EditProduct() {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId) || products[0];

  return (
    <div className="space-y-6">
      <PageHeader title="Edit Product" description={product.name} />
      <ProductEditorForm product={product} />
    </div>
  );
}
