import { useState } from "react";
import { Plus, X, User, Mail, Phone, Briefcase, MapPin, FileText, GraduationCap, Clock, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLayout from "@/components/admin/AdminLayout";
import DataTable from "@/components/admin/DataTable";
import FormModal from "@/components/admin/FormModal";
import { TextField, SelectField } from "@/components/admin/Fields";
import { useAdmin } from "@/context/AdminContext";

const emptyRole = { roleName: "", qualification: "", experience: "", location: "", workCulture: "" };

const workOptions = [
  { value: "Remote", label: "Remote" },
  { value: "Onsite", label: "Onsite" },
];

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

export default function JobRoleManagement() {
  const { jobRoles, jobRoleOps, jobApplications, jobAppOps } = useAdmin();
  const [tab, setTab] = useState("roles"); // "roles" | "applications"
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyRole);
  const [errors, setErrors] = useState({});
  const [selected, setSelected] = useState(null);

  const open = (mode, data = emptyRole) => { setModal({ mode }); setForm(data); setErrors({}); };
  const close = () => setModal(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.roleName.trim()) e.roleName = "Role name is required";
    if (!form.qualification.trim()) e.qualification = "Qualification is required";
    if (!form.experience.trim()) e.experience = "Experience is required";
    if (!form.location.trim()) e.location = "Location is required";
    if (!form.workCulture) e.workCulture = "Work culture is required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    modal.mode === "edit" ? jobRoleOps.update(form.id, form) : jobRoleOps.add(form);
    close();
  };

  const updateStatus = (id, status) => {
    jobAppOps.update(id, { status });
    if (selected?.id === id) setSelected((s) => ({ ...s, status }));
  };

  const handleDeleteApp = (id) => {
    jobAppOps.remove(id);
    if (selected?.id === id) setSelected(null);
  };

  const roleColumns = [
    { key: "roleName", label: "Role Name" },
    { key: "qualification", label: "Qualification" },
    { key: "experience", label: "Experience" },
    { key: "location", label: "Location" },
    {
      key: "workCulture", label: "Work Culture",
      render: (v) => (
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${v === "Remote" ? "bg-blue-500/20 text-blue-400" : "bg-orange-500/20 text-orange-400"}`}>
          {v}
        </span>
      ),
    },
  ];

  const appColumns = [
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
    { key: "jobRole", label: "Applied For" },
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
        <h1 className="font-display text-2xl font-bold">Job Role Management</h1>
        {tab === "roles" && (
          <Button onClick={() => open("create")} className="gap-2"><Plus size={16} /> Add Job Role</Button>
        )}
        {tab === "applications" && (
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            {jobApplications.length} Applications
          </span>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-muted/50 rounded-lg w-fit mb-6">
        {[["roles", "Job Roles"], ["applications", "Applications"]].map(([key, label]) => (
          <button
            key={key}
            onClick={() => { setTab(key); setSelected(null); }}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tab === key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            {label}
            {key === "applications" && jobApplications.length > 0 && (
              <span className="ml-2 px-1.5 py-0.5 rounded-full bg-primary/20 text-primary text-xs">{jobApplications.length}</span>
            )}
          </button>
        ))}
      </div>

      {/* Job Roles Tab */}
      {tab === "roles" && (
        <DataTable
          columns={roleColumns}
          data={jobRoles}
          onEdit={(row) => open("edit", row)}
          onDelete={jobRoleOps.remove}
        />
      )}

      {/* Applications Tab */}
      {tab === "applications" && (
        <div className="flex gap-6">
          <div className={selected ? "flex-1 min-w-0" : "w-full"}>
            <DataTable
              columns={appColumns}
              data={jobApplications}
              onDelete={handleDeleteApp}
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
                  <p className="text-muted-foreground text-sm">{selected.jobRole}</p>
                  <span className={`mt-2 px-3 py-0.5 rounded-full text-xs font-medium border ${statusColors[selected.status] ?? "bg-muted text-muted-foreground border-border"}`}>
                    {selected.status}
                  </span>
                </div>

                <div className="px-5 py-2">
                  <DetailRow icon={User} label="Full Name" value={selected.name} />
                  <DetailRow icon={Phone} label="Phone Number" value={selected.phone} />
                  <DetailRow icon={Mail} label="Email" value={selected.email} />
                  <DetailRow icon={Briefcase} label="Applied For" value={selected.jobRole} />
                  <DetailRow icon={GraduationCap} label="Qualification" value={selected.qualification} />
                  <DetailRow icon={Clock} label="Experience" value={selected.experience} />
                  <DetailRow icon={MapPin} label="Location" value={selected.location} />
                  <DetailRow icon={Activity} label="Applied On" value={selected.date} />
                  {selected.message && <DetailRow icon={FileText} label="Cover Letter" value={selected.message} />}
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
                  <Button size="sm" variant="outline" className="w-full" onClick={() => handleDeleteApp(selected.id)}>Delete Application</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {modal && (
        <FormModal title={modal.mode === "edit" ? "Edit Job Role" : "New Job Role"} onClose={close} onSubmit={handleSubmit}>
          <TextField label="Role Name" placeholder="e.g. Frontend Developer" value={form.roleName} onChange={set("roleName")} error={errors.roleName} />
          <TextField label="Qualification" placeholder="e.g. B.Tech in CS" value={form.qualification} onChange={set("qualification")} error={errors.qualification} />
          <TextField label="Experience" placeholder="e.g. 1-2 years" value={form.experience} onChange={set("experience")} error={errors.experience} />
          <TextField label="Location" placeholder="e.g. Chennai, Tamil Nadu" value={form.location} onChange={set("location")} error={errors.location} />
          <SelectField label="Work Culture" options={workOptions} value={form.workCulture} onChange={set("workCulture")} error={errors.workCulture} />
        </FormModal>
      )}
    </AdminLayout>
  );
}
