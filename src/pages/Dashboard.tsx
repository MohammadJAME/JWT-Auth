import { useAuthStore } from "../store/auth.store";

export default function Dashboard() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <pre className="mt-4 bg-gray-100 p-4">{JSON.stringify(user, null, 2)}</pre>
      <button className="mt-4 bg-red-500 text-white px-4 py-2" onClick={logout}>Logout</button>
    </div>
  );
}
