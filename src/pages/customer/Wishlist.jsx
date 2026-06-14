import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { ProductCard } from "../../components/cards/ProductCard";
import { EmptyState } from "../../components/common/EmptyState";
import { PageHeader } from "../../components/common/PageHeader";
import { useWishlistStore } from "../../store/wishlistStore";

export function Wishlist() {
  const navigate = useNavigate();
  const items = useWishlistStore((state) => state.items);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Wishlist" description="Products saved for later comparison and checkout." />
      <div className="mt-6">
        {items.length === 0 ? (
          <EmptyState icon={Heart} title="No wishlist items" actionLabel="Explore products" onAction={() => navigate("/products")} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
