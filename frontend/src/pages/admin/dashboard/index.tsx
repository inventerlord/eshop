import { useOutletContext } from "react-router-dom";
import type { LayoutContextType } from "../layout/types";
import { useEffect } from "react";
import { getAdmin } from "@/store/authAdminSlice";
import { useAppSelector } from "@/store/hooks";
import AdminDashboard from "../rolebase/admin/dashboard"
const Dashboard = () => {
  const { setBreadcrumb } = useOutletContext<LayoutContextType>()
  const admin = useAppSelector(getAdmin)
  useEffect(() => {
    setBreadcrumb(["Dashboard"]);
  }, [setBreadcrumb]);



  if (admin?.role === "admin")
    return <AdminDashboard />;
}

export default Dashboard;