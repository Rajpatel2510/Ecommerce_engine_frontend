import { useState } from "react";
import { useForm } from "react-hook-form";
import { Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { categories } from "../../data/mockData";
import { productService } from "../../services/productService";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { ImageUpload } from "./ImageUpload";

export function ProductEditorForm({ product }) {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: product?.name || "",
      brand: product?.brand || "",
      category: product?.category || "electronics",
      price: product?.price || "",
      mrp: product?.mrp || "",
      stock: product?.stock || "",
      description: product?.description || ""
    }
  });

  async function onSubmit(values) {
    setIsSaving(true);
    const payload = {
      ...values,
      price: Number(values.price),
      mrp: Number(values.mrp),
      stock: Number(values.stock)
    };

    if (product?.id) {
      await productService.updateProduct(product.id, payload);
    } else {
      await productService.createProduct(payload);
    }

    setIsSaving(false);
    navigate("/seller/products");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Product name"
            error={errors.name?.message}
            {...register("name", { required: "Product name is required" })}
          />
          <Input label="Brand" error={errors.brand?.message} {...register("brand", { required: "Brand is required" })} />
          <Select
            label="Category"
            options={categories.map((category) => ({ value: category.id, label: category.name }))}
            {...register("category", { required: "Category is required" })}
          />
          <Input
            label="Stock"
            type="number"
            error={errors.stock?.message}
            {...register("stock", { required: "Stock is required", min: { value: 0, message: "Stock cannot be negative" } })}
          />
          <Input
            label="Selling price"
            type="number"
            error={errors.price?.message}
            {...register("price", { required: "Selling price is required", min: { value: 1, message: "Price must be positive" } })}
          />
          <Input
            label="MRP"
            type="number"
            error={errors.mrp?.message}
            {...register("mrp", { required: "MRP is required", min: { value: 1, message: "MRP must be positive" } })}
          />
        </div>
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Description</span>
          <textarea
            rows="6"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            {...register("description")}
          />
        </label>
      </section>
      <aside className="space-y-4">
        <ImageUpload />
        <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <Button type="submit" icon={Save} className="w-full" isLoading={isSaving}>
            Save product
          </Button>
        </section>
      </aside>
    </form>
  );
}
