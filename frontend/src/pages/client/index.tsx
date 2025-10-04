import { lazy } from "react";


export {default as ClientLayout} from "./layout"

export const HomePage = lazy(() => import("./home"))



export const LoginPage = lazy(() => import("./auth/loginPage"))
export const RegisterPage = lazy(() => import("./auth/registerPage"))