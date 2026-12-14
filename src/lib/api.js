import { authClient } from "@/lib/auth-client";

export async function api(path, { method = "GET", body } = {}) {
  const { data, error } = await authClient.token();
  if (error) throw new Error("Please log in again");

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.token}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.message || "Request failed");
  return result;
}