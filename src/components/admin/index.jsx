import { useState } from "react";
import { Link, useLocation, useNavigate, Navigate } from "react-router-dom";
import {
  LayoutDashboard, MessageSquare, Star, Briefcase,
  Mail, Users, Building2, Menu, LogOut, X, Pencil, Trash2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/context/AdminContext";

// ─── Sidebar nav items ────────────────────────────────────────────────────────
const navItems = [
  { label: "Dashboard",    icon: LayoutDashboard, path: "/admin" },
  { label: "Popups",       icon: MessageSquare,   path: "/admin/popups" },
  { label: "Testimonials", icon: Star,            path: "/admin/testimonials" },
  { label: "Job Roles",    icon: Briefcase,       path: "/admin/job-roles" },
  { label: "Contacts",     icon: Mail,            path: "/admin/contacts" },
  { label: "Interns",      icon: Users,           path: "/admin/interns" },
  { label: "Clients",      icon: Building2,       path: "/admin/clients" },
];

// ─── AdminLayout ──────────────────────────────────────────────────────────────
export function AdminLayout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { adminLogout } = useAdmin();

  const handleLogout = () => { adminLogout(); navigate("/"); };

  return (
    <div className="min-h-screen flex bg-background">
      {open && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside className={cn(
        "fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-30 flex flex-col transition-transform duration-300",
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="p-6 border-b border-border">
          <span className="font-display font-bold text-xl gradient-text">iZone Admin</span>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(({ label, icon: Icon, path }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                location.pathname === path
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground w-full transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className="sticky top-0 z-10 bg-card border-b border-border px-4 py-3 flex items-center gap-4 lg:hidden">
          <button onClick={() => setOpen(true)}><Menu size={22} /></button>
          <span className="font-display font-bold gradient-text">iZone Admin</span>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

// ─── DataTable ────────────────────────────────────────────────────────────────
export function DataTable({ columns, data, onEdit, onDelete, onRowClick, selectedId }) {
  if (!data.length)
    return <div className="text-center py-16 text-muted-foreground">No records found.</div>;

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
              className={cn(
                "transition-colors",
                row.id === selectedId
                  ? "bg-primary/10 border-l-2 border-primary"
                  : i % 2 === 0 ? "bg-card hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/40",
                onRowClick && "cursor-pointer"
              )}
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

// ─── FormModal ────────────────────────────────────────────────────────────────
export function FormModal({ title, onClose, onSubmit, children, submitting }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="bg-card border border-border rounded-xl w-full max-w-lg max-h-[90vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display font-semibold text-lg">{title}</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={onSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">{children}</div>
          <div className="p-5 border-t border-border flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Field components ─────────────────────────────────────────────────────────
export function Field({ label, error, children }) {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm font-medium">{label}</label>}
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export function TextField({ label, error, textarea, ...props }) {
  return (
    <Field label={label} error={error}>
      {textarea
        ? <Textarea {...props} className="bg-background border-border resize-none" rows={3} />
        : <Input {...props} className="bg-background border-border" />}
    </Field>
  );
}

export function SelectField({ label, error, options, ...props }) {
  return (
    <Field label={label} error={error}>
      <select
        {...props}
        className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      >
        <option value="">Select...</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  );
}

// ─── DetailRow (shared by intern & job pages) ─────────────────────────────────
export function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
        <Icon size={15} className="text-primary" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
        <p className="text-sm font-medium text-foreground break-words">{value || "—"}</p>
      </div>
    </div>
  );
}

// ─── ProtectedRoute ───────────────────────────────────────────────────────────
export function ProtectedRoute({ children }) {
  const { isAdminLoggedIn } = useAdmin();
  return isAdminLoggedIn ? children : <Navigate to="/admin/login" replace />;
}
