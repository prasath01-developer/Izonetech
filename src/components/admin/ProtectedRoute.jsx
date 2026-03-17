import { Navigate } from "react-router-dom";
import { useAdmin } from "@/context/AdminContext";

export default function ProtectedRoute({ children }) {
  const { isAdminLoggedIn } = useAdmin();
  return isAdminLoggedIn ? children : <Navigate to="/admin/login" replace />;
}
