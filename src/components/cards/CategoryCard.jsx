import { Link } from "react-router-dom";

export function CategoryCard({ category }) {
  return (
    <Link to={`/products?category=${category.id}`} className="group block overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="font-bold text-slate-950">{category.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{category.itemCount.toLocaleString("en-IN")} products</p>
      </div>
    </Link>
  );
}
