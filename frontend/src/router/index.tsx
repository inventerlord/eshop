import { AdminLayout, AdminLoginPage, AuthAdminLayout, DashboardPage } from "@/pages/admin";
import { ClientLayout, HomePage, LoginPage, RegisterPage } from "@/pages/client";
import { useRoutes } from "react-router-dom";
import { AdminProtectedRoute, GuestAdminRoutes } from "./wrapper";

const Router = () => {

  const routes = [
    {
      path: "/admin",
      element: (
        <AdminProtectedRoute>
          <AdminLayout />
        </AdminProtectedRoute>
      ),
      children: [
        {
          index: true,
          element: <DashboardPage />,
        },
      ]
    },
    {
      path: "/admin",
      element: (
        <GuestAdminRoutes>
          <AuthAdminLayout />
        </GuestAdminRoutes>
      ),
      children: [
        {
          path: "login",
          element: <AdminLoginPage />,
        },
      ]
    },
    {
      path: "/",
      element: <ClientLayout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "login",
          element: <LoginPage />,
        },
        {
          path: "register",
          element: <RegisterPage />,
        },
      ]
    },
  ];

  return useRoutes(routes);
};

export default Router;
