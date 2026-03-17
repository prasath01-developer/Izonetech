import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DataTable({ columns, data, onEdit, onDelete, onRowClick, selectedId }) {
  if (!data.length)
    return (
      <div className="text-center py-16 text-muted-foreground">No records found.</div>
    );

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted/50">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="text-left px-4 py-3 font-medium text-muted-foreground whitespace-nowrap">
                {col.label}
              </th>
            ))}
            {(onEdit || onDelete) && (
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={row.id}
              onClick={() => onRowClick?.(row)}
              className={`transition-colors ${
                row.id === selectedId
                  ? "bg-primary/10 border-l-2 border-primary"
                  : i % 2 === 0
                  ? "bg-card hover:bg-muted/30"
                  : "bg-muted/20 hover:bg-muted/40"
              } ${onRowClick ? "cursor-pointer" : ""}`}
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 align-middle">
                  {col.render ? col.render(row[col.key], row) : (row[col.key] ?? "—")}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <div className="flex gap-2">
                    {onEdit && (
                      <Button size="icon" variant="ghost" onClick={() => onEdit(row)}>
                        <Pencil size={15} />
                      </Button>
                    )}
                    {onDelete && (
                      <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => onDelete(row.id)}>
                        <Trash2 size={15} />
                      </Button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
