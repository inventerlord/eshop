import { lazy } from "react"


export { default as AuthAdminLayout } from "./auth/layout"
export { default as AdminLayout } from "./layout"


export const AdminLoginPage = lazy(() => import("./auth/loginPage"))



export const DashboardPage = lazy(() => import("./dashboard"))