import { ClientLayout } from "@/pages";
import { HomePage, LoginPage } from "@/pages/client";
import { useRoutes } from "react-router-dom";

const Router = () => {

  const routes = [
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
      ]
    },
  ];

  return useRoutes(routes);
};

export default Router;
