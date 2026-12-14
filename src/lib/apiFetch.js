// Returns the logged-in user's JWT, or null when signed out
export async function getToken() {
  const res = await fetch("/api/auth/token", { credentials: "include" });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error("Could not check your login");
  const { token } = await res.json();
  return token;
}

// Calls the Express API with the token attached
export async function apiFetch(path, token, options = {}) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    ...options,
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.body && { "Content-Type": "application/json" }),
      ...options.headers,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}