import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BadgePercent, Clock, Sparkles, Star, Truck } from "lucide-react";
import { brands, categories, heroSlides, products, testimonials } from "../../data/mockData";
import { CategoryCard } from "../../components/cards/CategoryCard";
import { ProductCard } from "../../components/cards/ProductCard";
import { SectionHeader } from "../../components/common/SectionHeader";
import { ProductGridSkeleton } from "../../components/loaders/Skeleton";
import { Button } from "../../components/ui/Button";
import { useFeaturedProducts } from "../../hooks/useProducts";

export function Home() {
  const navigate = useNavigate();
  const { data: featured = [], isLoading } = useFeaturedProducts();
  const hero = heroSlides[0];

  return (
    <div className="bg-surface">
      <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="relative min-h-[24rem] overflow-hidden rounded-lg">
          <img src={hero.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
          <div className="relative flex min-h-[24rem] max-w-2xl flex-col justify-center px-6 py-10 text-white md:px-10">
            <p className="text-sm font-bold uppercase tracking-normal text-amber-200">{hero.eyebrow}</p>
            <h1 className="mt-3 text-3xl font-black leading-tight md:text-5xl">{hero.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-100">{hero.copy}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button icon={ArrowRight} onClick={() => navigate("/products")}>
                {hero.cta}
              </Button>
              <Button variant="secondary" onClick={() => navigate("/seller")}>
                Seller portal
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-3 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {[
          { icon: Truck, label: "Fast delivery", text: "Priority dispatch from verified sellers" },
          { icon: Star, label: "Trusted ratings", text: "Reviews across product and seller quality" },
          { icon: BadgePercent, label: "Live deals", text: "Flash sale, coupons, and bank offers" },
          { icon: Clock, label: "Easy returns", text: "Clear order timelines and support" }
        ].map((item) => (
          <article key={item.label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <item.icon className="h-6 w-6 text-brand-700" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-slate-950">{item.label}</h2>
            <p className="mt-1 text-sm text-slate-500">{item.text}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeader title="Featured Categories" action={<Link className="text-sm font-bold text-brand-700" to="/categories">View all</Link>} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Trending" title="Best Sellers" description="High-intent products across marketplace categories." />
        {isLoading ? (
          <ProductGridSkeleton />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[1fr_2fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <Sparkles className="h-8 w-8 text-amber-500" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-bold text-slate-950">Flash Sale</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Limited stock products with deeper marketplace discounts.</p>
            <Button className="mt-5" onClick={() => navigate("/products")}>
              Explore sale
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(2, 5).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeader title="Featured Brands" />
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand) => (
            <div key={brand} className="rounded-lg border border-slate-200 bg-white p-5 text-center font-black text-slate-800 shadow-sm">
              {brand}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeader title="Recommended Products" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(4, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeader title="Customer Testimonials" />
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex text-amber-400">
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">"{item.quote}"</p>
              <p className="mt-4 font-bold text-slate-950">{item.name}</p>
              <p className="text-sm text-slate-500">{item.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-slate-950 p-6 text-white shadow-sm md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">Deals delivered to your inbox</h2>
            <p className="mt-2 text-sm text-slate-300">Fresh arrivals, sale windows, and seller picks.</p>
          </div>
          <form className="mt-5 flex max-w-md flex-1 gap-2 md:ml-8 md:mt-0">
            <input className="h-11 min-w-0 flex-1 rounded-lg border border-white/10 bg-white px-3 text-sm text-slate-900 outline-none" placeholder="Email address" />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
