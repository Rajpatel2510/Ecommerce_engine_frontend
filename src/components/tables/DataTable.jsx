import { useMemo, useState } from "react";
import { Download, Search, SlidersHorizontal, Trash2 } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Pagination } from "../ui/Pagination";
import { Select } from "../ui/Select";

function getCellValue(row, column) {
  if (column.accessor) {
    return column.accessor(row);
  }

  return row[column.key];
}

function statusColor(value) {
  if (["Active", "Verified", "Delivered", "Available", "Success"].includes(value)) return "green";
  if (["Pending", "Processing", "Paused", "Low Stock", "Info"].includes(value)) return "amber";
  if (["Returned", "Cancelled", "Blocked"].includes(value)) return "rose";
  return "blue";
}

export function DataTable({ title, rows = [], columns = [], pageSize = 6 }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]);
  const [sort, setSort] = useState({ key: columns[0]?.key, direction: "asc" });

  const statuses = useMemo(
    () => [...new Set(rows.map((row) => row.status).filter(Boolean))],
    [rows]
  );

  const filteredRows = useMemo(() => {
    const normalized = query.toLowerCase();
    const nextRows = rows
      .filter((row) => (status === "all" ? true : row.status === status))
      .filter((row) => JSON.stringify(row).toLowerCase().includes(normalized));

    if (!sort.key) {
      return nextRows;
    }

    return [...nextRows].sort((a, b) => {
      const aValue = String(getCellValue(a, { key: sort.key }) ?? "");
      const bValue = String(getCellValue(b, { key: sort.key }) ?? "");
      return sort.direction === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
    });
  }, [query, rows, sort, status]);

  const pageCount = Math.max(Math.ceil(filteredRows.length / pageSize), 1);
  const currentRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);

  function toggleAll() {
    const currentIds = currentRows.map((row) => row.id);
    const allSelected = currentIds.every((id) => selected.includes(id));
    setSelected(allSelected ? selected.filter((id) => !currentIds.includes(id)) : [...new Set([...selected, ...currentIds])]);
  }

  function exportCsv() {
    const header = columns.map((column) => column.label).join(",");
    const body = filteredRows
      .map((row) => columns.map((column) => `"${String(getCellValue(row, column) ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([`${header}\n${body}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${title || "table"}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function sortBy(column) {
    if (column.sortable === false) {
      return;
    }

    setSort((state) => ({
      key: column.key,
      direction: state.key === column.key && state.direction === "asc" ? "desc" : "asc"
    }));
  }

  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-200 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          {title ? <h2 className="text-lg font-bold text-slate-950">{title}</h2> : null}
          {selected.length ? <p className="mt-1 text-sm font-semibold text-brand-700">{selected.length} selected</p> : null}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            aria-label="Search table"
            icon={Search}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search"
            className="sm:w-56"
          />
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
            options={[{ label: "All statuses", value: "all" }, ...statuses.map((item) => ({ label: item, value: item }))]}
            className="sm:w-44"
          />
          <Button variant="secondary" icon={Download} onClick={exportCsv}>
            Export
          </Button>
          <Button variant="subtle" icon={SlidersHorizontal}>
            Filter
          </Button>
          {selected.length ? (
            <Button variant="danger" icon={Trash2} onClick={() => setSelected([])}>
              Clear
            </Button>
          ) : null}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="w-12 px-4 py-3 text-left">
                <input
                  type="checkbox"
                  aria-label="Select page"
                  checked={currentRows.length > 0 && currentRows.every((row) => selected.includes(row.id))}
                  onChange={toggleAll}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  onClick={() => sortBy(column)}
                  className="whitespace-nowrap px-4 py-3 text-left font-bold text-slate-600"
                >
                  <button type="button" className="inline-flex items-center gap-1">
                    {column.label}
                    {sort.key === column.key ? <span className="text-brand-700">{sort.direction === "asc" ? "↑" : "↓"}</span> : null}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {currentRows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label={`Select ${row.id}`}
                    checked={selected.includes(row.id)}
                    onChange={() =>
                      setSelected((state) => (state.includes(row.id) ? state.filter((id) => id !== row.id) : [...state, row.id]))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                </td>
                {columns.map((column) => {
                  const value = getCellValue(row, column);

                  return (
                    <td key={column.key} className="whitespace-nowrap px-4 py-3 text-slate-700">
                      {column.render ? column.render(row) : column.key === "status" ? <Badge color={statusColor(value)}>{value}</Badge> : value}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
    </section>
  );
}
