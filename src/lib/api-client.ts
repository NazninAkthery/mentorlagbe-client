const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export async function getAccessToken(): Promise<string> {
  const response = await fetch(`${apiUrl}/api/token`, {
    credentials: "include",
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Please sign in again to continue.");
  const data = (await response.json()) as { token: string };
  return data.token;
}

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const token = await getAccessToken();
  const response = await fetch(`${apiUrl}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...init.headers,
    },
  });
  const data = (await response.json()) as T & { message?: string };
  if (!response.ok) throw new Error(data.message ?? "The request could not be completed.");
  return data;
}

export { apiUrl };
