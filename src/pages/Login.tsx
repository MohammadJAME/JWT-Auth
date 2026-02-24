import { useState } from "react";
import { loginApi, profileApi } from "../services/auth.api";
import { useAuthStore } from "../store/auth.store";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const setToken = useAuthStore((s) => s.setToken);
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    const { access_token } = await loginApi({ email, password });
    setToken(access_token);
    const profile = await profileApi(access_token);
    setUser(profile);
    navigate("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="w-80 space-y-4">
        <h1 className="text-2xl font-bold">Login</h1>
        <input className="w-full border p-2" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full border p-2" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full bg-black text-white py-2">Login</button>
        <Link className="text-sm underline" to="/signup">Create account</Link>
      </form>
    </div>
  );
}
