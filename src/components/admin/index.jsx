import { useState } from "react";
import { Link, useLocation, useNavigate, Navigate } from "react-router-dom";
import {
  LayoutDashboard, MessageSquare, Star, Briefcase,
  Mail, Users, Building2, Menu, LogOut, X, Pencil, Trash2, ChevronRight, UserCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/context/AdminContext";

const navItems = [
  { label: "Dashboard",       icon: LayoutDashboard, path: "/admin" },
  { label: "Popups",          icon: MessageSquare,   path: "/admin/popups" },
  { label: "Clients",         icon: Building2,       path: "/admin/clients" },
  { label: "Testimonials",    icon: Star,            path: "/admin/testimonials" },
  { label: "Team",            icon: UserCircle,      path: "/admin/team" },
  { label: "Job Roles",       icon: Briefcase,       path: "/admin/job-roles" },
  { label: "Contacts",        icon: Mail,            path: "/admin/contacts" },
  { label: "Interns",         icon: Users,           path: "/admin/interns" },
];

// ─── AdminLayout ──────────────────────────────────────────────────────────────
export function AdminLayout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { adminLogout } = useAdmin();

  const handleLogout = () => { adminLogout(); window.location.href = "/"; };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-30 flex flex-col transition-transform duration-300 ease-in-out",
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Logo */}
        <div className="p-5 border-b border-border flex items-center justify-between">
          <span className="font-display font-bold text-xl gradient-text">iZone Admin</span>
          <button className="lg:hidden text-muted-foreground hover:text-foreground" onClick={() => setOpen(false)}>
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {navItems.map(({ label, icon: Icon, path }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                  active
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon size={17} />
                <span className="flex-1">{label}</span>
                {active && <ChevronRight size={14} className="text-primary" />}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-border">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive w-full transition-colors"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Mobile topbar */}
        <header className="sticky top-0 z-10 bg-card/95 backdrop-blur border-b border-border px-4 py-3 flex items-center justify-between lg:hidden">
          <button
            onClick={() => setOpen(true)}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
          >
            <Menu size={20} />
          </button>
          <span className="font-display font-bold gradient-text">iZone Admin</span>
          <div className="w-8" />
        </header>

        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

// ─── DataTable — desktop table + mobile cards ─────────────────────────────────
export function DataTable({ columns, data, onEdit, onDelete, onRowClick, selectedId }) {
  if (!data.length)
    return (
      <div className="text-center py-16 text-muted-foreground text-sm">No records found.</div>
    );

  return (
    <>
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-border">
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
                    <div className="flex gap-1">
                      {onEdit && (
                        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => onEdit(row)}>
                          <Pencil size={14} />
                        </Button>
                      )}
                      {onDelete && (
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => onDelete(row.id)}>
                          <Trash2 size={14} />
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

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {data.map((row) => (
          <div
            key={row.id}
            onClick={() => onRowClick?.(row)}
            className={cn(
              "glass-card p-4 rounded-xl border transition-all",
              row.id === selectedId ? "border-primary bg-primary/5" : "border-border",
              onRowClick && "cursor-pointer active:scale-[0.99]"
            )}
          >
            {/* Primary field (first column) */}
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1 min-w-0">
                {columns[0].render
                  ? columns[0].render(row[columns[0].key], row)
                  : <p className="font-medium text-sm truncate">{row[columns[0].key] ?? "—"}</p>
                }
              </div>
              {(onEdit || onDelete) && (
                <div className="flex gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                  {onEdit && (
                    <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => onEdit(row)}>
                      <Pencil size={13} />
                    </Button>
                  )}
                  {onDelete && (
                    <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => onDelete(row.id)}>
                      <Trash2 size={13} />
                    </Button>
                  )}
                </div>
              )}
            </div>
            {/* Remaining fields as key-value pairs */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {columns.slice(1).map((col) => (
                <div key={col.key} className="min-w-0">
                  <p className="text-xs text-muted-foreground">{col.label}</p>
                  <div className="text-xs font-medium truncate mt-0.5">
                    {col.render ? col.render(row[col.key], row) : (row[col.key] ?? "—")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── FormModal ────────────────────────────────────────────────────────────────
export function FormModal({ title, onClose, onSubmit, children, submitting }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/60">
      <div className="bg-card border border-border rounded-t-2xl sm:rounded-xl w-full sm:max-w-lg max-h-[92vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-display font-semibold text-base">{title}</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground p-1">
            <X size={18} />
          </button>
        </div>
        <form onSubmit={onSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">{children}</div>
          <div className="px-5 py-4 border-t border-border flex gap-3 justify-end">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>Cancel</Button>
            <Button type="submit" size="sm" disabled={submitting}>
              {submitting ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Field components ─────────────────────────────────────────────────────────
export function Field({ label, error, children }) {
  return (
    <div className="space-y-1.5">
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
        ? <Textarea {...props} className="bg-background border-border resize-none text-sm" rows={3} />
        : <Input {...props} className="bg-background border-border text-sm" />}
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

// ─── DetailRow ────────────────────────────────────────────────────────────────
export function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-border last:border-0">
      <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
        <Icon size={13} className="text-primary" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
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
