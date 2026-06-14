import { forwardRef } from "react";
import { cn } from "../../utils/cn";

export const Input = forwardRef(({ label, error, icon: Icon, className, type = "text", ...props }, ref) => (
  <label className="block">
    {label ? <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span> : null}
    <span className="relative block">
      {Icon ? <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /> : null}
      <input
        ref={ref}
        type={type}
        className={cn(
          "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100",
          Icon ? "pl-10" : "",
          error ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100" : "",
          className
        )}
        {...props}
      />
    </span>
    {error ? <span className="mt-1 block text-sm text-rose-600">{error}</span> : null}
  </label>
));

Input.displayName = "Input";
