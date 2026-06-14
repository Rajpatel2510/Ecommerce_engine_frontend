import { BellRing } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";
import { useNotificationStore } from "../../store/notificationStore";

export function Notifications() {
  const notifications = useNotificationStore((state) => state.notifications);
  const markAsRead = useNotificationStore((state) => state.markAsRead);
  const markAllRead = useNotificationStore((state) => state.markAllRead);

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Notifications" description="Order, seller, and marketplace updates." actions={<Button onClick={markAllRead}>Mark all read</Button>} />
      <div className="mt-6 space-y-3">
        {notifications.map((item) => (
          <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              <BellRing className={`mt-1 h-5 w-5 ${item.read ? "text-slate-400" : "text-brand-700"}`} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <h2 className="font-bold text-slate-950">{item.title}</h2>
                <p className="mt-1 text-sm text-slate-500">{item.body}</p>
              </div>
              {!item.read ? (
                <Button variant="secondary" size="sm" onClick={() => markAsRead(item.id)}>
                  Read
                </Button>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
