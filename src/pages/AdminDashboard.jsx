import { Link } from "react-router-dom";
import { MessageSquare, Star, Briefcase, Mail, Users, Building2 } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { useAdmin } from "@/context/AdminContext";

const modules = [
  { label: "Popups", icon: MessageSquare, path: "/admin/popups", key: "popups", color: "text-blue-500" },
  { label: "Testimonials", icon: Star, path: "/admin/testimonials", key: "testimonials", color: "text-yellow-500" },
  { label: "Job Roles", icon: Briefcase, path: "/admin/job-roles", key: "jobRoles", color: "text-purple-500" },
  { label: "Clients", icon: Building2, path: "/admin/clients", key: "clients", color: "text-pink-500" },
  { label: "Interns", icon: Users, path: "/admin/interns", key: "interns", color: "text-orange-500" },
  { label: "Contacts", icon: Mail, path: "/admin/contacts", key: "contacts", color: "text-green-500" },
];


export default function AdminDashboard() {
  const admin = useAdmin();

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Welcome to iZone Admin Panel</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {modules.map(({ label, icon: Icon, path, key, color }) => (
          <Link
            key={key}
            to={path}
            className="glass-card p-6 hover-glow flex items-center gap-5 group transition-all"
          >
            <div className={`w-14 h-14 rounded-xl bg-muted flex items-center justify-center ${color}`}>
              <Icon size={26} />
            </div>
            <div>
              <p className="text-3xl font-bold font-display">{admin[key]?.length ?? 0}</p>
              <p className="text-muted-foreground text-sm">{label}</p>
            </div>
          </Link>
        ))}
      </div>
    </AdminLayout>
  );
}
