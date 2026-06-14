import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories } from "../../data/mockData";
import { useProducts } from "../../hooks/useProducts";
import { ProductCard } from "../../components/cards/ProductCard";
import { EmptyState } from "../../components/common/EmptyState";
import { ErrorState } from "../../components/common/ErrorState";
import { PageHeader } from "../../components/common/PageHeader";
import { ProductGridSkeleton } from "../../components/loaders/Skeleton";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";

export function ProductListing() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    query: "",
    category: searchParams.get("category") || "",
    inStock: false
  });
  const { data, isLoading, isError, refetch } = useProducts(filters);

  useEffect(() => {
    setFilters((state) => ({ ...state, category: searchParams.get("category") || "" }));
  }, [searchParams]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Product Listing" description="Search, filter, and compare products across marketplace sellers." />
      <div className="mt-6 grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_14rem_10rem]">
        <Input
          value={filters.query}
          onChange={(event) => setFilters((state) => ({ ...state, query: event.target.value }))}
          placeholder="Search products"
          aria-label="Search products"
        />
        <Select
          value={filters.category}
          onChange={(event) => setFilters((state) => ({ ...state, category: event.target.value }))}
          aria-label="Category"
          options={[{ label: "All categories", value: "" }, ...categories.map((item) => ({ label: item.name, value: item.id }))]}
        />
        <label className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={(event) => setFilters((state) => ({ ...state, inStock: event.target.checked }))}
            className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
          />
          In stock
        </label>
      </div>

      <div className="mt-6">
        {isLoading ? <ProductGridSkeleton /> : null}
        {isError ? <ErrorState onRetry={refetch} description="Product data could not be loaded." /> : null}
        {!isLoading && !isError && data?.items?.length === 0 ? <EmptyState title="No products found" /> : null}
        {!isLoading && !isError && data?.items?.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
