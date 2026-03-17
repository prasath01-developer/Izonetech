import { useState } from "react";
import { Eye, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLayout from "@/components/admin/AdminLayout";
import DataTable from "@/components/admin/DataTable";
import { useAdmin } from "@/context/AdminContext";

export default function ContactManagement() {
  const { contacts, contactOps } = useAdmin();
  const [viewing, setViewing] = useState(null);

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "subject", label: "Subject" },
    { key: "date", label: "Date" },
  ];

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Contact Management</h1>
          <p className="text-muted-foreground text-sm mt-1">Submissions from the website contact form.</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={contacts}
        onEdit={(row) => setViewing(row)}
        onDelete={contactOps.remove}
      />

      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h3 className="font-display font-semibold text-lg">Contact Details</h3>
              <button onClick={() => setViewing(null)}><X size={20} /></button>
            </div>
            <div className="p-5 space-y-3 text-sm">
              {[["Name", "name"], ["Email", "email"], ["Phone", "phone"], ["Subject", "subject"], ["Date", "date"], ["Message", "message"]].map(([label, key]) => (
                <div key={key}>
                  <span className="font-medium text-muted-foreground">{label}: </span>
                  <span className="text-foreground">{viewing[key] || "—"}</span>
                </div>
              ))}
            </div>
            <div className="p-5 border-t border-border flex justify-end">
              <Button variant="outline" onClick={() => setViewing(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
