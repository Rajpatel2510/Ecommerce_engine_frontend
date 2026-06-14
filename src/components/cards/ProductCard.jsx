import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "../../store/cartStore";
import { useWishlistStore } from "../../store/wishlistStore";
import { formatCurrency } from "../../utils/currency";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";

export function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const hasItem = useWishlistStore((state) => state.hasItem(product.id));
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <article className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute left-3 top-3">
            <Badge color={product.badge === "Flash Sale" ? "rose" : "amber"}>{product.badge}</Badge>
          </div>
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">{product.brand}</p>
            <Link to={`/products/${product.id}`} className="mt-1 block line-clamp-2 font-bold text-slate-950 hover:text-brand-700">
              {product.name}
            </Link>
          </div>
          <IconButton
            icon={Heart}
            label={hasItem ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => toggleItem(product)}
            className={hasItem ? "border-rose-200 bg-rose-50 text-rose-600" : ""}
          />
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">
            <Star className="h-3 w-3 fill-current" aria-hidden="true" />
            {product.rating}
          </span>
          <span className="text-xs text-slate-500">({product.reviews.toLocaleString("en-IN")})</span>
        </div>
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <span className="text-lg font-bold text-slate-950">{formatCurrency(product.price)}</span>
          <span className="text-sm text-slate-400 line-through">{formatCurrency(product.mrp)}</span>
          <span className="text-sm font-semibold text-emerald-600">{discount}% off</span>
        </div>
        <Button className="mt-4 w-full" icon={ShoppingCart} onClick={() => addItem(product)}>
          Add to cart
        </Button>
      </div>
    </article>
  );
}
