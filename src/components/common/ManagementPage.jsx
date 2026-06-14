import { Plus } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { DataTable } from "../tables/DataTable";
import { Button } from "../ui/Button";

export function ManagementPage({ title, description, rows, columns, createLabel, onCreate }) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={
          createLabel ? (
            <Button icon={Plus} onClick={onCreate}>
              {createLabel}
            </Button>
          ) : null
        }
      />
      <DataTable title={title} rows={rows} columns={columns} />
    </div>
  );
}
