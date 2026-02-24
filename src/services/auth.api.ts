const BASE = "https://api.escuelajs.co/api/v1";

// Login → access + refresh token
export async function loginApi(data) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Login failed");
  return res.json();
}


// Signup → Platzi API users endpoint
export async function signupApi(data) {
  const res = await fetch(`${BASE}/users/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...data,
      avatar: "https://i.pravatar.cc/150",
    }),
  });

  if (!res.ok) throw new Error("Signup failed");
  return res.json();
}

// Get user profile
export async function profileApi(token) {
  const res = await fetch(`${BASE}/auth/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Unauthorized");
  return res.json();
}

// Refresh access token
export async function refreshTokenApi() {
  const res = await fetch(`${BASE}/auth/refresh-token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // refresh token cookie
  });

  if (!res.ok) throw new Error("Refresh failed");
  return res.json(); // { access_token, refresh_token }
}
