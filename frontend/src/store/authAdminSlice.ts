import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "./types";
import Cookies from 'js-cookie'

interface AuthAdminState {
    user: AdminI | null;
    token: string | undefined;
}

interface AdminI {
    email: string;
    id: number;
    role: string;
    username: string;
}
const initialState: AuthAdminState = {
    user: null,
    token: Cookies.get('admin_token'),
};

export const authAdminSlice = createSlice({
    name: "auth_admin",
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.access_token;
            Cookies.set('admin_token', action.payload.access_token, {
                expires: 1,
                secure: import.meta.env.VITE_NODE_ENV,
                sameSite: 'strict',
                path: "/admin"
            });
        },
        setUser: (state, action) => {

            state.user = action.payload;
        },
        logout: (state) => {
            state.user = null;
            state.token = undefined;
            Cookies.remove('admin_token', { path: '/admin' });
        },
    }
});



export const { setUser, setCredentials, logout } = authAdminSlice.actions;


export const getAdmin = (state: RootState) => state.auth_admin.user;
export const getAuthAdminToken = (state: RootState) => state.auth_admin.token;

export default authAdminSlice.reducer;