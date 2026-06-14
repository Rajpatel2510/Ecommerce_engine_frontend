import { Mail } from "lucide-react";
import { initials } from "../../utils/formatters";
import { Badge } from "../ui/Badge";

export function UserCard({ user }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
          {initials(user.name)}
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-bold text-slate-950">{user.name}</h3>
          <p className="flex items-center gap-1 truncate text-sm text-slate-500">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {user.email}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <Badge color={user.status === "Active" || user.status === "Verified" ? "green" : "amber"}>{user.status}</Badge>
        <span className="text-sm font-semibold text-slate-600">{user.role}</span>
      </div>
    </article>
  );
}
