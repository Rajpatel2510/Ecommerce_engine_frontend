import { ImagePlus } from "lucide-react";

export function ImageUpload({ label = "Product images" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
      <span className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white px-4 py-8 text-center transition hover:border-brand-500 hover:bg-brand-50">
        <ImagePlus className="h-8 w-8 text-brand-700" aria-hidden="true" />
        <span className="mt-3 text-sm font-semibold text-slate-800">Upload images</span>
        <span className="mt-1 text-xs text-slate-500">PNG, JPG, or WEBP</span>
        <input type="file" multiple accept="image/*" className="sr-only" />
      </span>
    </label>
  );
}
