import { create } from "zustand";
import { setCookie, getCookie, deleteCookie } from "../utils/cookie";
import { decodeJwt } from "../utils/jwt";

export const useAuthStore = create((set) => ({
  accessToken: getCookie("access_token") || null,
  user: null,

  setToken: (token) => {
    const { exp } = decodeJwt(token);
    setCookie("access_token", token, exp * 1000);
    set({ accessToken: token });
  },

  setUser: (user) => set({ user }),

  logout: () => {
    deleteCookie("access_token");
    set({ accessToken: null, user: null });
  },
}));
