import { cn } from "../../utils/cn";

export function IconButton({ icon: Icon, label, className, variant = "light", ...props }) {
  const styles =
    variant === "dark"
      ? "bg-slate-900 text-white hover:bg-slate-800"
      : "bg-white text-slate-700 border border-slate-200 hover:border-brand-500 hover:text-brand-700";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn("inline-flex h-10 w-10 items-center justify-center rounded-lg transition", styles, className)}
      {...props}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
