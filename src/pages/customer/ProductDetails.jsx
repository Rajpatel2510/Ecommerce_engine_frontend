import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Heart, ShoppingBag, ShoppingCart, Star } from "lucide-react";
import { products } from "../../data/mockData";
import { useProduct } from "../../hooks/useProducts";
import { useCartStore } from "../../store/cartStore";
import { useWishlistStore } from "../../store/wishlistStore";
import { formatCurrency } from "../../utils/currency";
import { ProductCard } from "../../components/cards/ProductCard";
import { SectionHeader } from "../../components/common/SectionHeader";
import { Loader } from "../../components/loaders/Loader";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

export function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const hasItem = useWishlistStore((state) => state.hasItem(productId));
  const { data: product, isLoading } = useProduct(productId);
  const [image, setImage] = useState(null);

  if (isLoading || !product) {
    return <Loader label="Loading product" />;
  }

  const activeImage = image || product.gallery?.[0] || product.image;
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <img src={activeImage} alt={product.name} className="aspect-square w-full object-cover transition duration-300 group-hover:scale-110" />
          </div>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
            {(product.gallery || [product.image]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setImage(item)}
                className={`h-20 w-20 shrink-0 overflow-hidden rounded-lg border ${
                  item === activeImage ? "border-brand-600" : "border-slate-200"
                }`}
              >
                <img src={item} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <Badge color="amber">{product.badge}</Badge>
          <h1 className="mt-3 text-3xl font-black text-slate-950">{product.name}</h1>
          <p className="mt-2 text-sm text-slate-500">Sold by {product.seller} · Brand {product.brand}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
              {product.rating}
            </span>
            <span className="text-sm text-slate-500">{product.reviews.toLocaleString("en-IN")} reviews</span>
            <Badge color={product.stock > 20 ? "green" : "amber"}>{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</Badge>
          </div>
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">Price breakdown</p>
            <div className="mt-3 flex flex-wrap items-end gap-3">
              <span className="text-3xl font-black text-slate-950">{formatCurrency(product.price)}</span>
              <span className="text-lg text-slate-400 line-through">{formatCurrency(product.mrp)}</span>
              <span className="font-bold text-emerald-600">
                {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% off
              </span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {["Black", "Silver", "Blue"].map((variant) => (
                <button key={variant} type="button" className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold hover:border-brand-500">
                  {variant}
                </button>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button icon={ShoppingCart} onClick={() => addItem(product)}>
                Add To Cart
              </Button>
              <Button
                variant="secondary"
                icon={ShoppingBag}
                onClick={() => {
                  addItem(product);
                  navigate("/checkout");
                }}
              >
                Buy Now
              </Button>
              <Button variant={hasItem ? "danger" : "subtle"} icon={Heart} onClick={() => toggleItem(product)}>
                Wishlist
              </Button>
            </div>
          </div>
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Reviews</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Buyers mention consistent quality, quick shipping, and accurate product details from the seller.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-10">
        <SectionHeader title="Related Products" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
