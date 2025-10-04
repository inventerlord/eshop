// import axios from "axios"
import Api from "./api.service";

// const Api = axios.create({
//   baseURL: `${import.meta.env.VITE_SERVER_URI}/api/v1`
// })



export const loginAdmin = async (payload: { username: string, password: string }) => {
  const { username, password } = payload;

  try {
    const { data } = await Api.post('auth_admin/login', { username, password })
    return data
  } catch (error: any) {

    if (error.code === "ERR_NETWORK") {
      throw error?.message
    }
    throw error?.response?.data?.error
  }
}


export const getCurrentAdmin = async (token: string) => {

  try {
    const { data } = await Api.get('admin/me', {
      headers: { Authorization: `Bearer ${token}` }
    })
    return data
  } catch (error: any) {

    if (error.code === "ERR_NETWORK") {
      throw error?.message
    }
    throw error?.response?.data?.error
  }
}