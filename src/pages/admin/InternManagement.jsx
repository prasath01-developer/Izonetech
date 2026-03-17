import { useState } from "react";
import { X, User, Mail, Briefcase, Clock, Activity, FileText, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLayout from "@/components/admin/AdminLayout";
import DataTable from "@/components/admin/DataTable";
import { useAdmin } from "@/context/AdminContext";

const statusColors = {
  Pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
  Accepted: "bg-green-500/20 text-green-500 border-green-500/30",
  Rejected: "bg-red-500/20 text-red-400 border-red-500/30",
};

const DetailRow = ({ icon: Icon, label, value }) => (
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

export default function InternManagement() {
  const { internApplications, internAppOps } = useAdmin();
  const [selected, setSelected] = useState(null);

  const updateStatus = (id, status) => {
    internAppOps.update(id, { status });
    if (selected?.id === id) setSelected((s) => ({ ...s, status }));
  };

  const handleDelete = (id) => {
    internAppOps.remove(id);
    if (selected?.id === id) setSelected(null);
  };

  const columns = [
    {
      key: "name", label: "Applicant",
      render: (v) => (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0">
            {v?.[0]?.toUpperCase()}
          </div>
          <span className="font-medium">{v}</span>
        </div>
      ),
    },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "role", label: "Applied Role" },
    { key: "date", label: "Applied On" },
    {
      key: "status", label: "Status",
      render: (v) => (
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[v] ?? "bg-muted text-muted-foreground border-border"}`}>
          {v}
        </span>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Intern Applications</h1>
          <p className="text-muted-foreground text-sm mt-1">Applications submitted via the Career page.</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
          {internApplications.length} Applications
        </span>
      </div>

      <div className="flex gap-6">
        <div className={selected ? "flex-1 min-w-0" : "w-full"}>
          <DataTable
            columns={columns}
            data={internApplications}
            onDelete={handleDelete}
            onRowClick={(row) => setSelected(selected?.id === row.id ? null : row)}
            selectedId={selected?.id}
          />
        </div>

        {selected && (
          <div className="w-72 shrink-0">
            <div className="glass-card glow-border rounded-xl overflow-hidden sticky top-6">
              <div className="bg-primary/10 px-5 py-4 flex items-center justify-between">
                <span className="font-display font-semibold text-sm">Application Details</span>
                <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground">
                  <X size={16} />
                </button>
              </div>

              <div className="flex flex-col items-center pt-6 pb-4 px-5 border-b border-border">
                <div className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center text-2xl font-bold mb-3">
                  {selected.name?.[0]?.toUpperCase()}
                </div>
                <p className="font-display font-semibold text-base">{selected.name}</p>
                <p className="text-muted-foreground text-sm">{selected.role}</p>
                <span className={`mt-2 px-3 py-0.5 rounded-full text-xs font-medium border ${statusColors[selected.status] ?? "bg-muted text-muted-foreground border-border"}`}>
                  {selected.status}
                </span>
              </div>

              <div className="px-5 py-2">
                <DetailRow icon={User} label="Full Name" value={selected.name} />
                <DetailRow icon={Phone} label="Phone" value={selected.phone} />
                <DetailRow icon={Mail} label="Email" value={selected.email} />
                <DetailRow icon={Briefcase} label="Applied Role" value={selected.role} />
                <DetailRow icon={Clock} label="Duration" value={selected.duration} />
                <DetailRow icon={FileText} label="Qualification" value={selected.qualification} />
                <DetailRow icon={Activity} label="Applied On" value={selected.date} />
                {selected.message && <DetailRow icon={FileText} label="Message" value={selected.message} />}
                {selected.resume && (
                  <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <FileText size={15} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Resume / Document</p>
                      <a
                        href={selected.resume}
                        download={selected.resumeName || "resume"}
                        className="text-sm text-primary underline underline-offset-2 hover:opacity-80"
                      >
                        {selected.resumeName || "Download Resume"}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="px-5 pb-5 space-y-2">
                <p className="text-xs text-muted-foreground font-medium mb-1">Update Status</p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700 text-white" onClick={() => updateStatus(selected.id, "Accepted")}>Accept</Button>
                  <Button size="sm" variant="outline" className="flex-1 text-destructive border-destructive/30 hover:bg-destructive/10" onClick={() => updateStatus(selected.id, "Rejected")}>Reject</Button>
                </div>
                <Button size="sm" variant="outline" className="w-full" onClick={() => handleDelete(selected.id)}>Delete Application</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
