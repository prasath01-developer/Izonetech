import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLayout from "@/components/admin/AdminLayout";
import DataTable from "@/components/admin/DataTable";
import FormModal from "@/components/admin/FormModal";
import { TextField } from "@/components/admin/Fields";
import { useAdmin } from "@/context/AdminContext";

const empty = { clientName: "", companyName: "", contactEmail: "", phoneNumber: "", projectDetails: "" };

export default function ClientManagement() {
  const { clients, clientOps } = useAdmin();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  const open = (mode, data = empty) => { setModal({ mode }); setForm(data); setErrors({}); };
  const close = () => setModal(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.clientName.trim()) e.clientName = "Client name is required";
    if (!form.companyName.trim()) e.companyName = "Company name is required";
    if (!form.contactEmail.trim()) e.contactEmail = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.contactEmail)) e.contactEmail = "Invalid email";
    if (!form.phoneNumber.trim()) e.phoneNumber = "Phone number is required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    modal.mode === "edit" ? clientOps.update(form.id, form) : clientOps.add(form);
    close();
  };

  const columns = [
    { key: "clientName", label: "Client Name" },
    { key: "companyName", label: "Company" },
    { key: "contactEmail", label: "Email" },
    { key: "phoneNumber", label: "Phone" },
    { key: "projectDetails", label: "Project", render: (v) => <span className="line-clamp-1 max-w-xs">{v || "—"}</span> },
  ];

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Client Management</h1>
        <Button onClick={() => open("create")} className="gap-2"><Plus size={16} /> Add Client</Button>
      </div>

      <DataTable columns={columns} data={clients} onEdit={(row) => open("edit", row)} onDelete={clientOps.remove} />

      {modal && (
        <FormModal title={modal.mode === "edit" ? "Edit Client" : "New Client"} onClose={close} onSubmit={handleSubmit}>
          <TextField label="Client Name" placeholder="Full name" value={form.clientName} onChange={set("clientName")} error={errors.clientName} />
          <TextField label="Company Name" placeholder="Company Inc." value={form.companyName} onChange={set("companyName")} error={errors.companyName} />
          <TextField label="Contact Email" type="email" placeholder="email@company.com" value={form.contactEmail} onChange={set("contactEmail")} error={errors.contactEmail} />
          <TextField label="Phone Number" placeholder="+91 9999999999" value={form.phoneNumber} onChange={set("phoneNumber")} error={errors.phoneNumber} />
          <TextField label="Project Details" placeholder="Brief project description..." textarea value={form.projectDetails} onChange={set("projectDetails")} />
        </FormModal>
      )}
    </AdminLayout>
  );
}
