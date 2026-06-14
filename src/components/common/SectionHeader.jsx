export function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        {eyebrow ? <p className="text-sm font-bold uppercase tracking-normal text-brand-700">{eyebrow}</p> : null}
        <h2 className="text-xl font-bold text-slate-950 md:text-2xl">{title}</h2>
        {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
