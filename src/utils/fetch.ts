interface Params<T> {
  method?: "GET" | "POST" | "DELETE" | "PUT";
  endpoint: string;
  body?: T;
  errorMsg: string;
}

export async function CustomFetch<T = unknown, R = unknown>({
  method = "GET",
  endpoint,
  body,
  errorMsg,
}: Params<T>): Promise<R> {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const response = await fetch(`${BASE_URL}/api/v1/${endpoint}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: method !== "GET" ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new Error(errorMsg);
  }

  return response.json() as Promise<R>;
}
