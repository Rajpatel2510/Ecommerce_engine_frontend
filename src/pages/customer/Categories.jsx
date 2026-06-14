import { categories } from "../../data/mockData";
import { CategoryCard } from "../../components/cards/CategoryCard";
import { PageHeader } from "../../components/common/PageHeader";

export function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Categories" description="Browse marketplace departments and discover curated products from trusted sellers." />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
