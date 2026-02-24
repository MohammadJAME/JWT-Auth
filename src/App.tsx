import { RouterProvider } from "react-router-dom";
import { router } from "./app/router";
import { useEffect } from "react";
import { useAuthStore } from "./store/auth.store";
import { profileApi, refreshTokenApi } from "./services/auth.api";

export default function App() {
  const token = useAuthStore((s) => s.accessToken);
  const setToken = useAuthStore((s) => s.setToken);
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    async function init() {
      try {
        // اگر توکن داریم، profile بگیریم
        if (token) {
          const profile = await profileApi(token);
          setUser(profile);
        }
      } catch (err) {
        // اگر access token منقضی شده → refresh کنیم
        try {
          const { access_token } = await refreshTokenApi();
          setToken(access_token);
          const profile = await profileApi(access_token);
          setUser(profile);
        } catch (_) {
          // refresh failed → logout
        }
      }
    }

    init();
  }, [token]);

  return <RouterProvider router={router} />;
}
