import { useSearchParams } from "react-router-dom";
import { ProductCard } from "../../components/cards/ProductCard";
import { EmptyState } from "../../components/common/EmptyState";
import { PageHeader } from "../../components/common/PageHeader";
import { ProductGridSkeleton } from "../../components/loaders/Skeleton";
import { useProducts } from "../../hooks/useProducts";

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const { data, isLoading } = useProducts({ query });

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Search Results" description={query ? `Results for "${query}"` : "All searchable marketplace products."} />
      <div className="mt-6">
        {isLoading ? <ProductGridSkeleton /> : null}
        {!isLoading && data?.items?.length === 0 ? <EmptyState title="No matching products" /> : null}
        {!isLoading && data?.items?.length ? (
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
