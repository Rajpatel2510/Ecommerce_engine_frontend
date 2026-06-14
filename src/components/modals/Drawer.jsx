import { X } from "lucide-react";
import { IconButton } from "../ui/IconButton";

export function Drawer({ open, title, children, onClose }) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/50">
      <aside className="ml-auto flex h-full w-full max-w-sm flex-col bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h2 className="text-lg font-bold text-slate-950">{title}</h2>
          <IconButton icon={X} label="Close navigation" onClick={onClose} />
        </div>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
      </aside>
    </div>
  );
}
