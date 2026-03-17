import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLayout from "@/components/admin/AdminLayout";
import DataTable from "@/components/admin/DataTable";
import FormModal from "@/components/admin/FormModal";
import { TextField } from "@/components/admin/Fields";
import { useAdmin } from "@/context/AdminContext";

const empty = { title: "", description: "" };

export default function PopupManagement() {
  const { popups, popupOps } = useAdmin();
  const [modal, setModal] = useState(null); // null | { mode, data }
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  const open = (mode, data = empty) => { setModal({ mode }); setForm(data); setErrors({}); };
  const close = () => setModal(null);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.description.trim()) e.description = "Description is required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    modal.mode === "edit" ? popupOps.update(form.id, form) : popupOps.add(form);
    close();
  };

  const columns = [
    { key: "title", label: "Title" },
    { key: "description", label: "Description" },
  ];

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Popup Management</h1>
          <p className="text-muted-foreground text-sm mt-1">Popups display in the Hero section of the homepage.</p>
        </div>
        <Button onClick={() => open("create")} className="gap-2">
          <Plus size={16} /> Add Popup
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={popups}
        onEdit={(row) => open("edit", row)}
        onDelete={popupOps.remove}
      />

      {modal && (
        <FormModal
          title={modal.mode === "edit" ? "Edit Popup" : "New Popup"}
          onClose={close}
          onSubmit={handleSubmit}
        >
          <TextField
            label="Title"
            placeholder="Popup title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            error={errors.title}
          />
          <TextField
            label="Description"
            placeholder="Popup description"
            textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            error={errors.description}
          />
        </FormModal>
      )}
    </AdminLayout>
  );
}
