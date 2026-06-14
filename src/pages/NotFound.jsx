import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";
import { Button } from "../components/ui/Button";

export function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
        <SearchX className="mx-auto h-14 w-14 text-brand-700" aria-hidden="true" />
        <h1 className="mt-5 text-3xl font-black text-slate-950">Page not found</h1>
        <p className="mt-3 text-slate-500">The requested marketplace page is not available.</p>
        <Link to="/" className="mt-6 inline-flex">
          <Button>Back home</Button>
        </Link>
      </div>
    </section>
  );
}
