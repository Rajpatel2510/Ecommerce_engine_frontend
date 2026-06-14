import { activityFeed } from "../../data/mockData";
import { ManagementPage } from "../../components/common/ManagementPage";
import { auditColumns } from "../../constants/tableColumns";

const logs = activityFeed.map((action, index) => ({
  id: `AUD-${index + 101}`,
  actor: index % 2 ? "System" : "Admin",
  action,
  status: index % 2 ? "Info" : "Success"
}));

export function AuditLogs() {
  return (
    <ManagementPage
      title="Audit Logs"
      description="Trace important administrative and automated marketplace events."
      rows={logs}
      columns={auditColumns}
    />
  );
}
